"use client";

import { useEffect, useRef, type RefObject } from "react";

/** Run carousel work only while visible, using elapsed time instead of frame counts. */
export function useVisibleAnimation<T extends HTMLElement>(
  target: RefObject<T | null>,
  onFrame: (elapsed: number) => void,
  enabled = true,
) {
  const callback = useRef(onFrame);
  useEffect(() => { callback.current = onFrame; }, [onFrame]);

  useEffect(() => {
    const element = target.current;
    if (!element || !enabled) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let previous = 0;
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    };
    const tick = (now: number) => {
      callback.current(previous ? Math.min(now - previous, 64) : 0);
      previous = now;
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      if (visible && !document.hidden && !reduced.matches) {
        if (!frame) frame = requestAnimationFrame(tick);
      } else stop();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [target, enabled]);
}
