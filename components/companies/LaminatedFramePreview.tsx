"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ZoomIn } from "lucide-react";
import styles from "./LaminatedFramePreview.module.css";

type Sample = { u: number; v: number; width: number; height: number; x: number; y: number; localX: number; localY: number; zoom: number };
type FrameEdge = "top" | "bottom" | "left" | "right";
const magnification = 8;
const frameSamples: Record<FrameEdge, [number, number]> = { top: [0.5, 0.05], bottom: [0.5, 0.95], left: [0.06, 0.5], right: [0.94, 0.5] };
const cornerSamples: Record<FrameEdge, [number, number]> = { top: [0.94, 0.05], bottom: [0.94, 0.15], left: [0.8, 0.05], right: [0.96, 0.09] };

export default function LaminatedFramePreview({ name, image, imageClassName }: { name: string; image: string; imageClassName: string }) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [zoom, setZoom] = useState(magnification);
  const trigger = useRef<HTMLButtonElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const detail = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const sample = useRef<Sample | null>(null);
  const frame = useRef(0);
  const dismissed = useRef(false);
  const id = useId();
  const src = `/windows-doors/frame-colours/${image}.webp`;

  const measure = useCallback(() => {
    const element = photo.current;
    if (!element?.naturalWidth || !trigger.current?.getClientRects().length) return null;
    const bounds = element.getBoundingClientRect();
    const css = getComputedStyle(element);
    const left = parseFloat(css.paddingLeft), right = parseFloat(css.paddingRight);
    const top = parseFloat(css.paddingTop), bottom = parseFloat(css.paddingBottom);
    const corner = css.objectFit === "cover";
    const scale = (corner ? Math.max : Math.min)((bounds.width - left - right) / element.naturalWidth, (bounds.height - top - bottom) / element.naturalHeight);
    const width = element.naturalWidth * scale, height = element.naturalHeight * scale;
    const [positionX, positionY] = css.objectPosition.split(" ").map(value => parseFloat(value) / 100);
    return { width, height, corner, left: bounds.left + left + (bounds.width - left - right - width) * positionX, top: bounds.top + top + (bounds.height - top - bottom - height) * positionY };
  }, []);

  const point = (u: number, v: number, geometry: NonNullable<ReturnType<typeof measure>>): Sample => {
    const bounds = trigger.current!.getBoundingClientRect();
    const x = geometry.left + u * geometry.width, y = geometry.top + v * geometry.height;
    return { u, v, width: geometry.width, height: geometry.height, x, y, localX: x - bounds.left, localY: y - bounds.top, zoom: geometry.corner ? 2 : magnification };
  };

  const draw = useCallback(() => {
    const value = sample.current;
    if (!value || !popup.current || !detail.current) return;
    const width = Math.max(120, Math.min(260, innerWidth - 24, innerHeight - 160));
    const height = width + 64;
    const left = value.x + 22 + width <= innerWidth - 12 ? value.x + 22 : value.x - width - 22;
    popup.current.style.width = `${width}px`;
    popup.current.style.left = `${Math.max(12, Math.min(left, innerWidth - width - 12))}px`;
    popup.current.style.top = `${Math.max(84, Math.min(value.y - height / 2, innerHeight - height - 12))}px`;
    const center = detail.current.clientWidth / 2;
    detail.current.style.backgroundSize = `${value.width * value.zoom}px ${value.height * value.zoom}px`;
    detail.current.style.backgroundPosition = `${center - value.u * value.width * value.zoom}px ${center - value.v * value.height * value.zoom}px`;
    if (marker.current) {
      marker.current.style.left = `${value.localX}px`;
      marker.current.style.top = `${value.localY}px`;
    }
  }, []);

  const show = (value: Sample) => {
    sample.current = value;
    if (!open) {
      window.dispatchEvent(new CustomEvent("simmply:frame-finish-open", { detail: id }));
      setZoom(value.zoom);
      setOpen(true);
    }
    else if (!frame.current) frame.current = requestAnimationFrame(() => { frame.current = 0; draw(); });
  };

  const dismiss = () => { dismissed.current = true; setOpen(false); setPinned(false); };

  useLayoutEffect(() => { if (open) draw(); }, [open, draw]);

  useEffect(() => {
    if (!open) return;
    const close = (suppressHover = true) => { dismissed.current = suppressHover; setOpen(false); setPinned(false); };
    const outside = (event: PointerEvent) => { if (!trigger.current?.contains(event.target as Node)) close(); };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    const another = (event: Event) => { if ((event as CustomEvent<string>).detail !== id) close(); };
    const scroll = (event: Event) => {
      const element = trigger.current;
      if (event.target !== document && event.target !== window && !(element && event.target instanceof Element && event.target.contains(element))) return;
      const previous = sample.current, current = measure();
      // A queued scroll event may arrive after the current frame position was sampled.
      // Dismiss only if the frame actually moved, and let the next hover inspect it again.
      if (!previous || !current || Math.abs(current.left + previous.u * current.width - previous.x) > 1 || Math.abs(current.top + previous.v * current.height - previous.y) > 1) close(false);
    };
    const resize = () => close(false);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    window.addEventListener("scroll", scroll, true);
    window.addEventListener("resize", resize);
    window.addEventListener("simmply:frame-finish-open", another);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", scroll, true);
      window.removeEventListener("resize", resize);
      window.removeEventListener("simmply:frame-finish-open", another);
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [open, id, measure]);

  const focusEdge = (edge: FrameEdge = "top") => {
    const geometry = measure();
    if (geometry) {
      const [u, v] = (geometry.corner ? cornerSamples : frameSamples)[edge];
      dismissed.current = false;
      show(point(u, v, geometry));
    }
  };

  return (
    <>
      <div className={styles.preview}>
        <picture>
          <source media="(max-width: 639px)" srcSet={`/windows-doors/frame-colours/detail/${image}.webp`} type="image/webp" />
          <Image ref={photo} src={src} alt={`${name} finish on a window frame`} fill sizes="(min-width: 1024px) 230px, (min-width: 640px) 30vw, 148px" className={imageClassName} onLoad={() => { if (document.activeElement === trigger.current) focusEdge(); }} />
        </picture>
        <button
          ref={trigger}
          type="button"
          className={styles.trigger}
          aria-label={`Inspect ${name} frame finish`}
          aria-pressed={pinned}
          aria-describedby={open ? id : "laminated-colour-zoom-hint"}
          onPointerEnter={() => { dismissed.current = false; }}
          onPointerMove={(event) => {
            if (event.pointerType === "touch" || dismissed.current) return;
            const geometry = measure();
            if (!geometry) return;
            const u = (event.clientX - geometry.left) / geometry.width, v = (event.clientY - geometry.top) / geometry.height;
            const border = u >= 0.01 && u <= 0.99 && v >= 0.005 && v <= 0.995 && !(u > 0.13 && u < 0.87 && v > 0.10 && v < 0.91);
            if (border) show(point(u, v, geometry));
            else if (!pinned) setOpen(false);
          }}
          onPointerLeave={() => { dismissed.current = false; if (!pinned) setOpen(false); }}
          onFocus={() => { if (!open) focusEdge(); }}
          onBlur={dismiss}
          onClick={() => {
            if (pinned) dismiss();
            else { if (!open) focusEdge(); setPinned(true); }
          }}
          onKeyDown={(event) => {
            const edges: Record<string, FrameEdge> = { ArrowUp: "top", ArrowDown: "bottom", ArrowLeft: "left", ArrowRight: "right" };
            if (edges[event.key]) { event.preventDefault(); focusEdge(edges[event.key]); }
          }}
        >
          {open && <span ref={marker} className={styles.marker} aria-hidden="true" />}
          <span className={styles.zoomBadge} aria-hidden="true"><ZoomIn size={15} /></span>
        </button>
      </div>
      {open && createPortal(
        <div ref={popup} id={id} role="tooltip" className={styles.popup}>
          <div className={styles.header}><strong>{name}</strong><span>Finish close-up</span></div>
          <div ref={detail} className={styles.detail} role="img" aria-label={`${name} frame finish at ${zoom} times magnification`} style={{ backgroundImage: `url('/windows-doors/frame-colours/detail/${image}.webp'), url('${src}')` }} />
          <p className={styles.footer}>{zoom}× detail <span>{pinned ? "Tap frame again or press Esc to close" : "Move along the frame edge"}</span></p>
        </div>, document.body,
      )}
    </>
  );
}
