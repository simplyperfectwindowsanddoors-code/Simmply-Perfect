"use client";

import { useEffect, useRef } from "react";

export default function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    let visible = false;
    let disposed = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (!visible || document.hidden || reduced.matches || document.body.style.overflow === "hidden") {
        element.pause();
      } else {
        void element.play().catch(() => {});
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    const overlays = new MutationObserver(() => { if (!disposed) sync(); });
    overlays.observe(document.body, { attributes: true, attributeFilter: ["style"] });
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      disposed = true;
      observer.disconnect();
      overlays.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      element.pause();
    };
  }, []);

  return (
    <video ref={video} autoPlay muted loop playsInline preload="auto"
      poster="/videos/simmply-perfect-hero-clear-poster.jpg"
      width={1278} height={568} aria-label="Simmply Perfect Group brand film">
      <source src="/videos/simmply-perfect-hero-clear.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
}
