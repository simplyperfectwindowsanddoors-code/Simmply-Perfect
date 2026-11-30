"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Download, ExternalLink, Eye, X } from "lucide-react";
import PdfViewer from "@/components/catalogs/PdfViewer";
import { interiorCatalogues } from "@/data/interiors";
import styles from "./Interiors.module.css";

export default function CatalogueExplorer() {
  const [selected, setSelected] = useState<(typeof interiorCatalogues)[number] | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selected) return;
    preview.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    heading.current?.focus({ preventScroll: true });
  }, [selected]);

  return (
    <>
      <div className={styles.catalogues}>
        {interiorCatalogues.map((catalogue) => (
          <article key={catalogue.id} className={styles.catalogue}>
            <button type="button" className={styles.book} aria-label={`Preview ${catalogue.title} catalogue`}
              onClick={(event) => { trigger.current = event.currentTarget; setSelected(catalogue); }}>
              <Image src={catalogue.cover} alt={`${catalogue.title} catalogue cover`} fill sizes="(min-width: 1200px) 230px, (min-width: 640px) 30vw, 45vw" className={styles.bookImage} />
            </button>
            <div className={styles.catalogueBody}>
              <span className={styles.meta}>{catalogue.pages} PAGES · {catalogue.size}</span>
              <h3>{catalogue.title}</h3>
              <p>{catalogue.description}</p>
              <div className={styles.catalogueActions}>
                <a className={styles.openPdf} href={catalogue.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${catalogue.title} Catalogue PDF in a new tab`}>
                  Open PDF <ExternalLink size={13} aria-hidden="true" />
                </a>
                <button type="button" className={styles.textButton} onClick={(event) => { trigger.current = event.currentTarget; setSelected(catalogue); }}><Eye size={14} aria-hidden="true" />Preview</button>
                <a className={styles.textButton} href={catalogue.url} download aria-label={`Download ${catalogue.title} catalogue`}><Download size={14} aria-hidden="true" />Download</a>
              </div>
            </div>
          </article>
        ))}
      </div>
      {selected && (
        <div ref={preview} id="catalogue-preview" className={styles.preview}>
          <aside className={styles.previewCopy}>
            <span className={styles.eyebrow}>Your design reference</span>
            <h3 ref={heading} tabIndex={-1}>{selected.title}</h3>
            <p>{selected.description} Scroll through the pages, zoom into the details, or open the PDF in a new tab.</p>
            <div className={styles.previewActions}>
              <a href={selected.url} target="_blank" rel="noopener noreferrer" className={styles.primary}>Open PDF <ExternalLink size={15} aria-hidden="true" /></a>
              <a href={selected.url} download className={styles.secondary}>Download PDF <Download size={15} aria-hidden="true" /></a>
              <button type="button" className={styles.textButton} onClick={() => { setSelected(null); trigger.current?.focus({ preventScroll: true }); }}><X size={15} aria-hidden="true" />Close preview</button>
            </div>
          </aside>
          <PdfViewer key={selected.id} src={selected.url} title={`${selected.title} Catalogue`} className={styles.viewer} deferPageFetch />
        </div>
      )}
    </>
  );
}
