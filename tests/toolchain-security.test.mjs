import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { ESLint } from "eslint";

// Resolve the actual transitive packages used by the linter, not test-only copies.
const require = createRequire(import.meta.url);
const eslintRequire = createRequire(require.resolve("eslint"));
const spawn = eslintRequire("cross-spawn");
const cacheRequire = createRequire(eslintRequire.resolve("file-entry-cache"));
const flatCacheRequire = createRequire(cacheRequire.resolve("flat-cache"));
const { parse, stringify } = flatCacheRequire("flatted");

test("flatted safely parses deep literal nesting and malformed references", () => {
  const depth = 5000;
  let value = parse("[" + "[".repeat(depth) + "1" + "]".repeat(depth) + "]");
  for (let level = 0; level < depth; level++) {
    assert.ok(Array.isArray(value));
    value = value[0];
  }
  assert.equal(value, 1);
  assert.deepEqual(parse('[{"a":"1"},null]'), { a: null });
  assert.deepEqual(parse('[{"a":"9999"}]'), { a: undefined });
});

test("flatted preserves cyclic and shared cache values", () => {
  const shared = { finish: "Walnut" };
  const original = { first: shared, second: shared };
  original.self = original;
  const restored = parse(stringify(original));
  assert.equal(restored.self, restored);
  assert.equal(restored.first, restored.second);
  assert.equal(restored.first.finish, "Walnut");
});

test("ESLint saves, reloads and invalidates its persistent cache", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "simmply-eslint-cache-"));
  try {
    const file = path.join(directory, "fixture.js");
    const cacheLocation = path.join(directory, ".eslintcache");
    const options = {
      cwd: directory,
      overrideConfigFile: true,
      overrideConfig: { rules: { "no-unused-vars": "error" } },
      cache: true,
      cacheStrategy: "content",
      cacheLocation,
    };
    await writeFile(file, "const value = 1;\nconsole.log(value);\n");
    const [first] = await new ESLint(options).lintFiles([file]);
    assert.equal(first.errorCount, 0);
    assert.ok((await readFile(cacheLocation, "utf8")).length > 0);
    const [cached] = await new ESLint(options).lintFiles([file]);
    assert.deepEqual(cached.messages, first.messages);
    await writeFile(file, "const unused = 2;\n");
    const [changed] = await new ESLint(options).lintFiles([file]);
    assert.equal(changed.errorCount, 1);
    assert.equal(changed.messages[0].ruleId, "no-unused-vars");
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("cross-spawn preserves literal arguments and missing-command errors", () => {
  const args = ["space value", '"quoted"', "a&b|c^d%HOME%!VAR!", "back\\slash", "Hyderabad — frame"];
  const result = spawn.sync(process.execPath, ["-e", "process.stdout.write(JSON.stringify(process.argv.slice(1)))", ...args], {
    shell: false,
    encoding: "utf8",
    timeout: 5000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0);
  assert.deepEqual(JSON.parse(result.stdout), args);
  const missing = spawn.sync("simmply-command-does-not-exist-dec01", [], { shell: false, timeout: 5000 });
  assert.equal(missing.error?.code, "ENOENT");
});
