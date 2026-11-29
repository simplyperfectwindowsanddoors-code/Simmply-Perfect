/** Keep the local PDF worker, fonts and decoders matched to the installed PDF.js version. */
import { cp, mkdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const packageRoot = path.dirname(require.resolve("pdfjs-dist/package.json"));
const { version } = JSON.parse(await readFile(path.join(packageRoot, "package.json"), "utf8"));
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "public/vendor/pdfjs", version);
await mkdir(output, { recursive: true });
for (const file of ["pdf.worker.min.mjs", "pdf.renderer.min.mjs"]) {
  await cp(path.join(packageRoot, "legacy/build", file), path.join(output, file));
}
for (const directory of ["cmaps", "standard_fonts", "wasm"]) {
  await cp(path.join(packageRoot, directory), path.join(output, directory), { recursive: true });
}
await cp(path.join(packageRoot, "LICENSE"), path.join(output, "LICENSE"));
console.log(`Prepared local PDF.js ${version} assets.`);
