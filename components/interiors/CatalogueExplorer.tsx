"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download, ExternalLink, Eye, FileText, Maximize2, Minimize2, X } from "lucide-react";
import PdfViewer from "@/components/catalogs/PdfViewer";
import { interiorCatalogues } from "@/data/interiors";
import styles from "./Interiors.module.css";

type Catalogue = { id: string; pages: number; url: string; cover: string; title: string; description: string; size: string };

export default function CatalogueExplorer({ catalogues = interiorCatalogues, context = "interiors" }: { catalogues?: Catalogue[]; context?: "interiors" | "metalworks" } = {}) {
  const metal = context === "metalworks";
  const catalogueListId = useId();
  const catalogueList = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState({ previous: false, next: false });
  const [selected, setSelected] = useState<Catalogue | null>(null);
  const [expanded, setExpanded] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const expandButton = useRef<HTMLButtonElement>(null);
  const [reservedHeight, setReservedHeight] = useState(0);

  const updateScrollControls = () => {
    const list = catalogueList.current;
    if (!list) return;
    const previous = list.scrollLeft > 1;
    const next = list.scrollLeft + list.clientWidth < list.scrollWidth - 1;
    setScrollable((current) => current.previous === previous && current.next === next ? current : { previous, next });
  };

  useEffect(() => {
    if (metal || !catalogueList.current) return;
    const observer = new ResizeObserver(updateScrollControls);
    observer.observe(catalogueList.current);
    return () => observer.disconnect();
  }, [metal, catalogues.length]);

  const scrollCatalogues = (direction: number) => {
    const list = catalogueList.current;
    if (!list) return;
    list.scrollBy({ left: direction * list.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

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

  const toggleExpanded = () => {
    if (!expanded) setReservedHeight(preview.current?.getBoundingClientRect().height || 0);
    setExpanded((value) => !value);
  };

  return (
    <>
      {!metal && <div className={styles.catalogueScrollControls}>
        <button type="button" className={styles.iconButton} aria-label="Scroll to previous catalogues" aria-controls={catalogueListId} disabled={!scrollable.previous} onClick={() => scrollCatalogues(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
        <button type="button" className={styles.iconButton} aria-label="Scroll to next catalogues" aria-controls={catalogueListId} disabled={!scrollable.next} onClick={() => scrollCatalogues(1)}><ChevronRight size={20} aria-hidden="true" /></button>
      </div>}
      <div id={catalogueListId} ref={catalogueList} className={`${styles.catalogues} ${metal ? styles.metalCatalogues : styles.interiorCatalogues}`} role={metal ? undefined : "region"} aria-label={metal ? undefined : "Interior design catalogues"} tabIndex={metal ? undefined : 0} onScroll={metal ? undefined : updateScrollControls}>
        {catalogues.map((catalogue) => (
          <article key={catalogue.id} className={styles.catalogue}>
            <button type="button" className={styles.book} aria-label={`Preview ${catalogue.title} catalogue`} onClick={(event) => { trigger.current = event.currentTarget; setSelected(catalogue); }}>
              <Image src={catalogue.cover} alt={`${catalogue.title} catalogue cover`} fill sizes={metal ? "(min-width: 1200px) 380px, (min-width: 640px) 30vw, 110px" : "(min-width: 1200px) 230px, (min-width: 640px) 30vw, 45vw"} className={styles.bookImage} />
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
        <div className={styles.previewLayout}>
          {expanded && <button type="button" tabIndex={-1} aria-hidden="true" className={styles.previewBackdrop} onClick={() => setExpanded(false)} />}
          <div className={styles.previewReaderColumn} style={expanded ? { height: reservedHeight } : undefined}>
          <div ref={preview} id="catalogue-preview" className={`${styles.preview} ${metal ? styles.metalPreview : ""} ${expanded ? styles.previewExpanded : ""}`} role={expanded ? "dialog" : "region"} aria-modal={expanded ? true : undefined} aria-labelledby="catalogue-preview-title">
            <header className={styles.previewHeader}>
              <div className={styles.previewIdentity}><span className={styles.documentIcon}><FileText size={22} aria-hidden="true" /></span><div><p className={styles.previewKicker}>{metal ? "METALWORK DESIGN LIBRARY" : "DESIGN LIBRARY"}</p><h3 id="catalogue-preview-title" ref={heading} tabIndex={-1}>{selected.title} Catalogue</h3><span className={styles.previewMeta}>{selected.pages} pages · {selected.size} · PDF</span></div></div>
              <div className={styles.previewTools}>
                <a href={selected.url} target="_blank" rel="noopener noreferrer" className={styles.previewOpen}>Open PDF <ExternalLink size={14} aria-hidden="true" /></a>
                <a href={selected.url} download className={styles.previewDownload}>Download <Download size={14} aria-hidden="true" /></a>
                <button ref={expandButton} type="button" className={styles.previewToolButton} aria-label={expanded ? "Exit expanded preview" : "Expand preview"} title={expanded ? "Exit expanded preview" : "Expand preview"} aria-pressed={expanded} onClick={toggleExpanded}>{expanded ? <Minimize2 size={17} aria-hidden="true" /> : <Maximize2 size={17} aria-hidden="true" />}</button>
                <button type="button" className={styles.previewToolButton} aria-label="Close preview" title="Close preview" onClick={closePreview}><X size={18} aria-hidden="true" /><span className="sr-only">Close preview</span></button>
              </div>
            </header>
            <div className={styles.previewNavigation}><label htmlFor="interior-document">Catalogue</label><select id="interior-document" value={selected.id} onChange={(event) => setSelected(catalogues.find((item) => item.id === event.target.value) || null)}>{catalogues.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select><span>Browse the collection without leaving the reader.</span></div>
            <PdfViewer key={selected.id} src={selected.url} title={`${selected.title} Catalogue`} className={styles.viewer} deferPageFetch variant="reader" />
          </div>
          </div>
          <aside className={styles.previewNotes} aria-labelledby="catalogue-notes-title">
            <p className={styles.eyebrow}>{metal ? "From reference to fabrication" : "From inspiration to your interior"}</p>
            <h3 id="catalogue-notes-title">{metal ? <>Choose your design.<br />Plan the details.</> : <>Find a style.<br />Make it your own.</>}</h3>
            <p className={styles.previewDescription}>{selected.description} {metal ? "Compare the designs with your opening size, site conditions and preferred finish in mind." : "Explore the collection with your own room layout, measurements and preferences in mind."}</p>
            <ol className={styles.previewGuide}>
              {(metal ? [
                ["Shortlist a design", "Compare the patterns and proportions in the catalogue. Keep the page numbers for the designs you would like to discuss."],
                ["Consider the opening", "Bring the opening width and height, photographs of the site and any clearance or installation requirements."],
                ["Discuss the details", "Review the design, finish and fitting requirements together before finalising your fabrication enquiry."],
              ] : [
                ["Choose your direction", "Compare the colours, furniture shapes and finishes across the designs. Shortlist the combinations that feel right for your space."],
                ["Consider your room", "Note your room dimensions, door and window positions, storage needs and the space around your furniture."],
                ["Keep your references", "Save the catalogue name and the page numbers you like. Share them when discussing your interior requirements with us."],
              ]).map(([title, description], index) => <li key={title}><span>0{index + 1}</span><div><h4>{title}</h4><p>{description}</p></div></li>)}
            </ol>
            <div className={styles.previewEnquiry}><p>{metal ? "Bring your shortlisted designs and site measurements into the conversation." : "Bring your ideas, measurements and favourite catalogue pages into the conversation."}</p><Link href="/contact" className={styles.primary}>{metal ? "Discuss your metalwork" : "Discuss your interiors"} <ExternalLink size={15} aria-hidden="true" /></Link></div>
          </aside>
        </div>
      )}
    </>
  );
}
