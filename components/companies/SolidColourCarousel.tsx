"use client";

import { useEffect, useRef, useState } from "react";
import { useVisibleAnimation } from "@/lib/use-visible-animation";
import styles from "./FrameColours.module.css";

export type SolidColour = { name: string; colour: string };

export default function SolidColourCarousel({ colours }: { colours: SolidColour[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const loopWidth = useRef(0);
  const resume = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drag = useRef<{ id: number; x: number; scroll: number } | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const moving = !hovered && !focused && !interacting;

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const measure = () => {
      const first = element.querySelector<HTMLElement>("li");
      const clone = element.querySelector<HTMLElement>('[data-repeat="true"]');
      if (first && clone) loopWidth.current = clone.offsetLeft - first.offsetLeft;
      position.current = element.scrollLeft;
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    if (element.firstElementChild) observer.observe(element.firstElementChild);
    measure();
    return () => observer.disconnect();
  }, [colours.length]);

  useEffect(() => () => { if (resume.current) clearTimeout(resume.current); }, []);

  useEffect(() => { position.current = viewport.current?.scrollLeft || 0; }, [moving]);
  useVisibleAnimation(viewport, (elapsed) => {
    const element = viewport.current;
    if (!element || !loopWidth.current) return;
    position.current = (position.current + elapsed * 0.06) % loopWidth.current;
    element.scrollLeft = position.current;
  }, moving);

  const pauseForGesture = () => {
    if (resume.current) clearTimeout(resume.current);
    setInteracting(true);
  };
  const resumeAfterGesture = () => {
    if (resume.current) clearTimeout(resume.current);
    resume.current = setTimeout(() => setInteracting(false), 1200);
  };

  return (
    <>
      <div
        ref={viewport}
        className={styles.solidViewport}
        role="region"
        aria-label="Solid frame colours, automatically scrolling; hover or focus to pause"
        tabIndex={0}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
        onPointerDown={(event) => {
          if (event.pointerType === "mouse" && event.button !== 0) return;
          pauseForGesture();
          if (event.pointerType === "mouse") {
            drag.current = { id: event.pointerId, x: event.clientX, scroll: event.currentTarget.scrollLeft };
            event.currentTarget.setPointerCapture(event.pointerId);
          }
        }}
        onPointerMove={(event) => {
          if (!drag.current || drag.current.id !== event.pointerId) return;
          event.preventDefault();
          event.currentTarget.scrollLeft = drag.current.scroll + (drag.current.x - event.clientX) * 1.2;
        }}
        onPointerUp={(event) => {
          drag.current = null;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
          resumeAfterGesture();
        }}
        onPointerCancel={() => { drag.current = null; resumeAfterGesture(); }}
        onLostPointerCapture={() => { drag.current = null; resumeAfterGesture(); }}
        onPointerLeave={() => { if (!drag.current) resumeAfterGesture(); }}
        onWheel={() => { pauseForGesture(); resumeAfterGesture(); }}
      >
        <ul className={styles.solidTrack} aria-label="Solid frame colour options">
          {[0, 1, 2].flatMap((copy) => colours.map((finish) => (
            <li key={`${copy}-${finish.name}`} className={styles.solidCard} aria-hidden={copy > 0 ? true : undefined} data-repeat={copy > 0 ? "true" : undefined}>
              <figure>
                <div className={styles.solidSample} style={{ backgroundColor: finish.colour }} aria-hidden="true" />
                <figcaption>{finish.name}</figcaption>
              </figure>
            </li>
          )))}
        </ul>
      </div>
      <p className={styles.carouselHint}>Drag or swipe to explore the colours.</p>
    </>
  );
}
