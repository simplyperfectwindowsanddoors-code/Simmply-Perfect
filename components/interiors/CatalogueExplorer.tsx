"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Download, ExternalLink, Eye, FileText, Maximize2, Minimize2, X } from "lucide-react";
import PdfViewer from "@/components/catalogs/PdfViewer";
import { interiorCatalogues } from "@/data/interiors";
import styles from "./Interiors.module.css";

export default function CatalogueExplorer() {
  const [selected, setSelected] = useState<(typeof interiorCatalogues)[number] | null>(null);
  const [expanded, setExpanded] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const expandButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selected) return;
    if (preview.current?.contains(document.activeElement)) return;
    if (!expanded) preview.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    heading.current?.focus({ preventScroll: true });
  }, [selected, expanded]);

  useEffect(() => {
    if (!expanded) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const button = expandButton.current;
    button?.focus({ preventScroll: true });
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
      if (event.key !== "Tab") return;
      const controls = Array.from(preview.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select,[tabindex="0"]') || []).filter((element) => element.getClientRects().length > 0);
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", key);
    return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", key); button?.focus({ preventScroll: true }); };
  }, [expanded]);

  const closePreview = () => {
    setExpanded(false);
    setSelected(null);
    const button = trigger.current;
    requestAnimationFrame(() => {
      button?.focus({ preventScroll: true });
      button?.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
  };

  return (
    <>
      <div className={styles.catalogues}>
        {interiorCatalogues.map((catalogue) => (
          <article key={catalogue.id} className={styles.catalogue}>
            <button type="button" className={styles.book} aria-label={`Preview ${catalogue.title} catalogue`} onClick={(event) => { trigger.current = event.currentTarget; setSelected(catalogue); }}>
              <Image src={catalogue.cover} alt={`${catalogue.title} catalogue cover`} fill sizes="(min-width: 1200px) 230px, (min-width: 640px) 30vw, 45vw" className={styles.bookImage} />
            </button>
            <div className={styles.catalogueBody}>
              <span className={styles.meta}>{catalogue.pages} PAGES · {catalogue.size}</span><h3>{catalogue.title}</h3><p>{catalogue.description}</p>
              <div className={styles.catalogueActions}>
                <a className={styles.openPdf} href={catalogue.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${catalogue.title} Catalogue PDF in a new tab`}>Open PDF <ExternalLink size={13} aria-hidden="true" /></a>
                <button type="button" className={styles.textButton} onClick={(event) => { trigger.current = event.currentTarget; setSelected(catalogue); }}><Eye size={14} aria-hidden="true" />Preview</button>
                <a className={styles.textButton} href={catalogue.url} download aria-label={`Download ${catalogue.title} catalogue`}><Download size={14} aria-hidden="true" />Download</a>
              </div>
            </div>
          </article>
        ))}
      </div>
      {selected && (
        <>
          {expanded && <button type="button" tabIndex={-1} aria-hidden="true" className={styles.previewBackdrop} onClick={() => setExpanded(false)} />}
          <div ref={preview} id="catalogue-preview" className={`${styles.preview} ${expanded ? styles.previewExpanded : ""}`} role={expanded ? "dialog" : "region"} aria-modal={expanded ? true : undefined} aria-labelledby="catalogue-preview-title">
            <header className={styles.previewHeader}>
              <div className={styles.previewIdentity}><span className={styles.documentIcon}><FileText size={22} aria-hidden="true" /></span><div><p className={styles.previewKicker}>DESIGN LIBRARY</p><h3 id="catalogue-preview-title" ref={heading} tabIndex={-1}>{selected.title} Catalogue</h3><span className={styles.previewMeta}>{selected.pages} pages · {selected.size} · PDF</span></div></div>
              <div className={styles.previewTools}>
                <a href={selected.url} target="_blank" rel="noopener noreferrer" className={styles.previewOpen}>Open PDF <ExternalLink size={14} aria-hidden="true" /></a>
                <a href={selected.url} download className={styles.previewDownload}>Download <Download size={14} aria-hidden="true" /></a>
                <button ref={expandButton} type="button" className={styles.previewToolButton} aria-label={expanded ? "Exit expanded preview" : "Expand preview"} title={expanded ? "Exit expanded preview" : "Expand preview"} aria-pressed={expanded} onClick={() => setExpanded((value) => !value)}>{expanded ? <Minimize2 size={17} aria-hidden="true" /> : <Maximize2 size={17} aria-hidden="true" />}</button>
                <button type="button" className={styles.previewToolButton} aria-label="Close preview" title="Close preview" onClick={closePreview}><X size={18} aria-hidden="true" /><span className="sr-only">Close preview</span></button>
              </div>
            </header>
            <div className={styles.previewNavigation}><label htmlFor="interior-document">Catalogue</label><select id="interior-document" value={selected.id} onChange={(event) => setSelected(interiorCatalogues.find((item) => item.id === event.target.value) || null)}>{interiorCatalogues.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select><span>Browse the collection without leaving the reader.</span></div>
            <PdfViewer key={selected.id} src={selected.url} title={`${selected.title} Catalogue`} className={styles.viewer} deferPageFetch variant="reader" />
          </div>
        </>
      )}
    </>
  );
}
