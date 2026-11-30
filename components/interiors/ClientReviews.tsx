"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Quote } from "lucide-react";
import { reviewsData } from "@/data/interiors";
import { useVisibleAnimation } from "@/lib/use-visible-animation";
import styles from "./Interiors.module.css";

export default function ClientReviews() {
  const viewport = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const loopWidth = useRef(0);
  const resume = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const moving = !paused && !hovered && !focused && !interacting;

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const resize = new ResizeObserver(() => {
      const first = element.children[0] as HTMLElement;
      const clone = element.children[reviewsData.length] as HTMLElement;
      loopWidth.current = clone.offsetLeft - first.offsetLeft;
      position.current = element.scrollLeft;
    });
    resize.observe(element);
    return () => { resize.disconnect(); if (resume.current) clearTimeout(resume.current); };
  }, []);

  useEffect(() => { position.current = viewport.current?.scrollLeft || 0; }, [moving]);
  useVisibleAnimation(viewport, (elapsed) => {
    if (!viewport.current || !loopWidth.current) return;
    position.current = (position.current + elapsed * 0.026) % loopWidth.current;
    viewport.current.scrollLeft = position.current;
  }, moving);

  const pauseForGesture = () => {
    setInteracting(true);
    if (resume.current) clearTimeout(resume.current);
  };
  const resumeAfterGesture = () => {
    if (resume.current) clearTimeout(resume.current);
    resume.current = setTimeout(() => setInteracting(false), 1800);
  };

  return (
    <div className={styles.reviewCarousel}>
      <div className={styles.reviewControls}>
        <span>Client experiences</span>
        <button type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused} aria-label={paused ? "Resume review scrolling" : "Pause review scrolling"}>
          {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}{paused ? "Resume" : "Pause"}
        </button>
      </div>
      <div ref={viewport} className={styles.reviews} role="region" aria-label="Client experiences, automatically scrolling; focus or hover to pause" tabIndex={0}
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
        onPointerDown={pauseForGesture} onPointerUp={resumeAfterGesture} onPointerCancel={resumeAfterGesture}
        onPointerLeave={resumeAfterGesture}
        onWheel={() => { pauseForGesture(); resumeAfterGesture(); }}>
        {[...reviewsData, ...reviewsData].map((review, index) => (
          <figure key={`${review.name}-${index}`} className={styles.review} aria-hidden={index >= reviewsData.length ? true : undefined}>
            <Quote size={18} className={styles.reviewQuote} aria-hidden="true" />
            <blockquote>{review.review}</blockquote>
            <figcaption><p>{review.name}</p><span>{review.role}</span></figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
