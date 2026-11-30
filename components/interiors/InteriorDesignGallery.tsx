"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { interiorServices } from "@/data/interiors";
import styles from "./Interiors.module.css";

export default function InteriorDesignGallery() {
  const [selected, setSelected] = useState<(typeof interiorServices)[number] | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selected) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const controls = () => Array.from(panel.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') || []);
    controls()[0]?.focus({ preventScroll: true });
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") { if (photo) setPhoto(null); else setSelected(null); }
      if (event.key === "Tab") {
        const nodes = controls(), first = nodes[0], last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", key);
      trigger.current?.focus({ preventScroll: true });
    };
  }, [selected, photo]);

  return (
    <>
      <div className={styles.grid}>
        {interiorServices.map((service) => (
          <article key={service.title} className={styles.room}>
            <button type="button" className={styles.roomPhoto} aria-label={`Explore ${service.title}`} onClick={(event) => { trigger.current = event.currentTarget; setSelected(service); }}>
              <Image src={service.image} alt={service.title} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw" className={styles.cover} />
            </button>
            <div className={styles.roomCopy}>
              <h3>{service.title}</h3><p>{service.desc}</p>
              <button type="button" className={styles.textButton} onClick={(event) => { trigger.current = event.currentTarget; setSelected(service); }}>Explore the details <ArrowRight size={15} aria-hidden="true" /></button>
            </div>
          </article>
        ))}
      </div>
      {selected && (
        <div className={styles.modal}>
          <button type="button" className={styles.backdrop} tabIndex={-1} aria-hidden="true" aria-label="Close room details" onClick={() => { setPhoto(null); setSelected(null); }} />
          <div ref={panel} className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="interior-detail-title">
            <div className={styles.dialogTop}>
              <h2 id="interior-detail-title">{photo ? `${selected.title} — design view` : selected.title}</h2>
              <button type="button" className={styles.iconButton} aria-label={photo ? "Back to room details" : "Close room details"} onClick={() => { if (photo) setPhoto(null); else setSelected(null); }}><X size={19} aria-hidden="true" /></button>
            </div>
            {photo ? <div className={styles.fullImage}><Image src={photo} alt={`${selected.title} design`} fill sizes="90vw" /></div> : (
              <div className={styles.dialogGrid}>
                <div>
                  <button type="button" className={styles.detailImage} aria-label={`Enlarge ${selected.title} image`} onClick={() => setPhoto(selected.image)}>
                    <Image src={selected.image} alt={selected.title} fill sizes="(min-width: 640px) 500px, 90vw" className={styles.cover} />
                  </button>
                  <div className={styles.thumbnails}>
                    {selected.gallery.map((image, index) => <button key={image} type="button" className={styles.thumbnail} aria-label={`Enlarge ${selected.title} design ${index + 1}`} onClick={() => setPhoto(image)}><Image src={image} alt={`${selected.title}, design ${index + 1}`} fill sizes="120px" className={styles.cover} /></button>)}
                  </div>
                </div>
                <div className={styles.detailCopy}>
                  <p>{selected.fullDesc}</p><h3>Designed around the details</h3>
                  <ul className={styles.features}>{selected.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul>
                  <div className={styles.actions}><Link href="/contact" className={styles.primary}>Discuss this design <ArrowRight size={15} aria-hidden="true" /></Link><button type="button" className={styles.secondary} onClick={() => setSelected(null)}>Close details</button></div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
