"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Loader2, Minus, Plus, ScanLine } from "lucide-react";
import readerStyles from "./PdfReader.module.css";
import type { PDFDocumentProxy, PDFDocumentLoadingTask, PDFPageProxy, RenderTask } from "pdfjs-dist";

interface PdfViewerProps {
  src: string;
  title: string;
  className?: string;
  deferPageFetch?: boolean;
  variant?: "default" | "reader";
}

/** Scrollable pages work without a browser PDF plug-in, including on mobile. */
export default function PdfViewer({ src, title, className = "", deferPageFetch = false, variant = "default" }: PdfViewerProps) {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "200px" });
    if (container.current) observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className={`flex min-h-0 min-w-0 flex-col overflow-hidden bg-slate-100 ${variant === "reader" ? readerStyles.reader : ""} ${className}`}>
      {visible ? <PdfDocument key={src} src={src} title={title} deferPageFetch={deferPageFetch} variant={variant} /> : (
        <div role="status" className="flex min-h-40 flex-1 items-center justify-center gap-2 p-6 text-sm text-slate-500">
          <FileLoading /> Preparing catalogue
        </div>
      )}
    </div>
  );
}

function FileLoading() {
  return <Loader2 aria-hidden="true" size={18} className="shrink-0 animate-spin" />;
}

function PdfDocument({ src, title, deferPageFetch, variant }: Pick<PdfViewerProps, "src" | "title" | "deferPageFetch" | "variant">) {
  const scrollArea = useRef<HTMLDivElement>(null);
  const [document, setDocument] = useState<{ pdf: PDFDocumentProxy; aspectRatio: number } | null>(null);
  const [error, setError] = useState(false);
  const [width, setWidth] = useState(0);
  const [zoom, setZoom] = useState(variant === "reader" ? 0.8 : 1);
  const [currentPage, setCurrentPage] = useState(1);
  const currentPageRef = useRef(1);
  const pageInput = useRef<HTMLInputElement>(null);
  const reader = variant === "reader";

  const goToPage = (requested: number) => {
    if (!document || !scrollArea.current || !Number.isFinite(requested)) return;
    const number = Math.max(1, Math.min(document.pdf.numPages, Math.round(requested)));
    const target = scrollArea.current.querySelector<HTMLElement>(`[data-pdf-page="${number}"]`);
    if (!target) return;
    const top = scrollArea.current.scrollTop + target.getBoundingClientRect().top - scrollArea.current.getBoundingClientRect().top - 12;
    scrollArea.current.scrollTo({ top: Math.max(0, top), behavior: "instant" });
    setCurrentPage(number);
    currentPageRef.current = number;
    if (pageInput.current) pageInput.current.value = String(number);
  };

  useEffect(() => {
    const area = scrollArea.current;
    if (!reader || !document || !area) return;
    const visible = new Map<number, number>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) visible.set(Number((entry.target as HTMLElement).dataset.pdfPage), entry.isIntersecting ? entry.intersectionRect.height : 0);
      const page = [...visible.entries()].sort((a, b) => b[1] - a[1])[0];
      if (!page || page[1] <= 0) return;
      setCurrentPage(page[0]);
      currentPageRef.current = page[0];
      const input = pageInput.current;
      if (input && input.ownerDocument.activeElement !== input) input.value = String(page[0]);
    }, { root: area, threshold: [0, 0.25, 0.5, 0.75, 1] });
    area.querySelectorAll("[data-pdf-page]").forEach((page) => observer.observe(page));
    return () => observer.disconnect();
  }, [reader, document]);

  // Keep the same page when expanding, rotating the device or changing zoom.
  useLayoutEffect(() => {
    const area = scrollArea.current;
    if (!reader || !document || !area || !width) return;
    const page = area.querySelector<HTMLElement>(`[data-pdf-page="${currentPageRef.current}"]`);
    if (!page) return;
    const top = area.scrollTop + page.getBoundingClientRect().top - area.getBoundingClientRect().top - 12;
    area.scrollTo({ top: Math.max(0, top), behavior: "instant" });
  }, [reader, document, width, zoom]);

  useEffect(() => {
    let cancelled = false;
    let task: PDFDocumentLoadingTask | undefined;
    async function load() {
      try {
        const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
        if (cancelled) return;
        const assets = `/vendor/pdfjs/${pdfjs.version}`;
        pdfjs.GlobalWorkerOptions.workerSrc = `${assets}/pdf.worker.min.mjs`;
        pdfjs.GlobalWorkerOptions.rendererSrc = `${assets}/pdf.renderer.min.mjs`;
        task = pdfjs.getDocument({
          url: src,
          cMapUrl: `${assets}/cmaps/`,
          cMapPacked: true,
          standardFontDataUrl: `${assets}/standard_fonts/`,
          wasmUrl: `${assets}/wasm/`,
          ...(deferPageFetch ? { disableAutoFetch: true, disableStream: true, rangeChunkSize: 131072 } : {}),
        });
        const pdf = await task.promise;
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 1 });
        if (!cancelled) setDocument({ pdf, aspectRatio: viewport.width / viewport.height });
      } catch {
        if (!cancelled) setError(true);
      }
    }
    void load();
    return () => {
      cancelled = true;
      void task?.destroy().catch(() => {});
    };
  }, [src, deferPageFetch]);

  useEffect(() => {
    const element = scrollArea.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.max(0, Math.floor(entry.contentRect.width - 24)));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {reader ? <div className={readerStyles.toolbar}>
        <div className={readerStyles.navigation}>
          <button type="button" className={readerStyles.button} aria-label="Previous PDF page" disabled={!document || currentPage <= 1} onClick={() => goToPage(currentPage - 1)}><ChevronLeft size={16} aria-hidden="true" /></button>
          <form className={readerStyles.pageForm} onSubmit={(event) => { event.preventDefault(); goToPage(Number(pageInput.current?.value)); }}>
            <label><span className={readerStyles.pageLabel}>Page</span> <input ref={pageInput} type="number" min={1} max={document?.pdf.numPages || 1} defaultValue="1" disabled={!document} aria-label="Go to PDF page" /></label>
            <span>of {document?.pdf.numPages || "—"}</span><button type="submit" className={readerStyles.button} disabled={!document}>Go</button>
          </form>
          <button type="button" className={readerStyles.button} aria-label="Next PDF page" disabled={!document || currentPage >= document.pdf.numPages} onClick={() => goToPage(currentPage + 1)}><ChevronRight size={16} aria-hidden="true" /></button>
        </div>
        <div className={readerStyles.zoom}>
          <button type="button" className={readerStyles.button} aria-label="Zoom out catalogue" disabled={zoom <= 0.8} onClick={() => setZoom((value) => Math.max(0.8, Math.round((value - 0.2) * 100) / 100))}><Minus size={15} aria-hidden="true" /></button>
          <span className={readerStyles.zoomValue}>{Math.round(zoom * 100)}%</span>
          <button type="button" className={readerStyles.button} aria-label="Zoom in catalogue" disabled={zoom >= 2} onClick={() => setZoom((value) => Math.min(2, Math.round((value + 0.2) * 100) / 100))}><Plus size={15} aria-hidden="true" /></button>
          <button type="button" className={readerStyles.button} onClick={() => setZoom(1)} aria-label="Fit PDF to width"><ScanLine size={15} aria-hidden="true" /><span className={readerStyles.fitLabel}>Fit width</span></button>
        </div>
        <span className={readerStyles.status} role="status">{error ? "Preview unavailable" : document ? "Scroll to explore" : "Loading catalogue…"}</span>
      </div> : <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 [@media(max-height:500px)]:py-1">
        <span role="status">{document ? `${document.pdf.numPages} pages · Scroll to browse` : error ? "Preview unavailable" : "Loading catalogue…"}</span>
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Zoom out catalogue" disabled={zoom <= 1} onClick={() => setZoom((value) => Math.max(1, value - 0.25))} className="flex h-9 w-9 items-center justify-center rounded-lg text-[#0A2E6F] hover:bg-blue-50 disabled:opacity-30">
            <Minus size={16} aria-hidden="true" />
          </button>
          <span className="min-w-10 text-center tabular-nums">{Math.round(zoom * 100)}%</span>
          <button type="button" aria-label="Zoom in catalogue" disabled={zoom >= 2} onClick={() => setZoom((value) => Math.min(2, value + 0.25))} className="flex h-9 w-9 items-center justify-center rounded-lg text-[#0A2E6F] hover:bg-blue-50 disabled:opacity-30">
            <Plus size={16} aria-hidden="true" />
          </button>
          <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} PDF in a new tab`} className="ml-1 flex h-9 items-center gap-1 rounded-lg px-2 font-semibold text-[#0A2E6F] hover:bg-blue-50">
            Open PDF <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>}
      <div ref={scrollArea} role="region" aria-label={`${title}, scrollable catalogue pages`} tabIndex={0} className={`min-h-0 min-w-0 flex-1 overflow-auto overscroll-contain p-3 [scrollbar-gutter:stable] [-webkit-overflow-scrolling:touch] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0A2E6F] ${reader ? readerStyles.pages : ""}`}>
        {error ? (
          <div role="alert" className="p-6 text-center text-sm leading-7 text-slate-600">
            This catalogue could not be previewed. You can still{" "}
            <a href={src} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0A2E6F] underline">open the original PDF</a>{" "}
            or <a href={src} download className="font-semibold text-[#0A2E6F] underline">download it</a>.
          </div>
        ) : document && width > 0 ? (
          <div className="mx-auto space-y-4" style={{ width: Math.round(width * zoom) }}>
            {Array.from({ length: document.pdf.numPages }, (_, index) => (
              <PdfPage key={index} pdf={document.pdf} number={index + 1} width={Math.round(width * zoom)} aspectRatio={document.aspectRatio} root={scrollArea} src={src} />
            ))}
          </div>
        ) : (
          <div role="status" className="flex min-h-40 items-center justify-center gap-2 p-6 text-sm text-slate-500"><FileLoading /> Loading catalogue pages</div>
        )}
      </div>
    </>
  );
}

function PdfPage({ pdf, number, width, aspectRatio, root, src }: {
  pdf: PDFDocumentProxy;
  number: number;
  width: number;
  aspectRatio: number;
  root: React.RefObject<HTMLDivElement | null>;
  src: string;
}) {
  const figure = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [nearby, setNearby] = useState(false);
  const [ratio, setRatio] = useState(aspectRatio);
  const [text, setText] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setNearby(entry.isIntersecting), {
      root: root.current, rootMargin: "500px 0px",
    });
    if (figure.current) observer.observe(figure.current);
    return () => observer.disconnect();
  }, [root]);

  useEffect(() => {
    const element = canvas.current;
    if (!nearby || !element) return;
    let cancelled = false;
    let render: RenderTask | undefined;
    let page: PDFPageProxy | undefined;
    async function draw() {
      try {
        page = await pdf.getPage(number);
        if (cancelled || !element) return;
        const base = page.getViewport({ scale: 1 });
        setRatio(base.width / base.height);
        const viewport = page.getViewport({ scale: width / base.width });
        const density = Math.min(window.devicePixelRatio || 1, 2);
        element.width = Math.floor(viewport.width * density);
        element.height = Math.floor(viewport.height * density);
        render = page.render({
          canvas: element, viewport,
          transform: density === 1 ? undefined : [density, 0, 0, density, 0, 0],
        });
        await render.promise;
        const content = await page.getTextContent();
        if (!cancelled) {
          setText(content.items.flatMap((item) => "str" in item ? [item.str] : []).join(" "));
          setError(false);
        }
      } catch {
        if (!cancelled) setError(true);
      }
    }
    void draw();
    return () => {
      cancelled = true;
      render?.cancel();
      page?.cleanup();
      // Offscreen pages keep their space but release their canvas memory.
      element.width = 0;
      element.height = 0;
    };
  }, [nearby, number, pdf, width]);

  return (
    <figure ref={figure} data-pdf-page={number} aria-label={`Catalogue page ${number} of ${pdf.numPages}`}>
      <div className="relative overflow-hidden bg-white shadow-sm" style={{ aspectRatio: ratio }}>
        {nearby && <canvas ref={canvas} role="img" aria-label={`Catalogue page ${number}`} className="block h-full w-full" />}
        {error && <a href={`${src}#page=${number}`} target="_blank" rel="noopener noreferrer" className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm text-[#0A2E6F] underline">Open page {number} in the original PDF</a>}
      </div>
      <figcaption className="mt-2 text-center text-xs text-slate-500">Page {number} of {pdf.numPages}</figcaption>
      {/* Mirror canvas text for assistive technologies. */}
      {text && <p className="sr-only">{text}</p>}
    </figure>
  );
}
