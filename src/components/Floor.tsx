"use client";

import { useEffect } from "react";

/**
 * The floor.
 *
 * One rAF-throttled read drives the whole page: it marks each block as the
 * scroll reaches it, and publishes progress (--scroll) and raw offset (--sy)
 * so the conveyor can run and the machine can keep count.
 *
 * The marking is a sweep, not an IntersectionObserver. An observer only fires
 * when intersection *changes*, so a block the reader jumps straight past -- an
 * anchor jump, a fast wheel, a restored scroll position -- can go from below
 * the fold to above it without ever reporting itself, and stays hidden for the
 * rest of the session. A sweep cannot miss: anything above the line is in,
 * however it got there.
 *
 * Everything degrades. The reveal styles are scoped to html.js, so with no
 * script the page renders fully composed; prefers-reduced-motion marks
 * everything in on the first frame and never reads again.
 */
export default function Floor() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");

    const marks = Array.from(
      document.querySelectorAll<HTMLElement>("[data-in]"),
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      marks.forEach((el) => el.classList.add("is-in"));
      root.style.setProperty("--scroll", "0");
      return;
    }

    const lights = Array.from(
      document.querySelectorAll<HTMLElement>("[data-light]"),
    );

    let pending = marks;
    let frame = 0;
    let wasLight = false;

    const read = () => {
      frame = 0;

      if (pending.length) {
        const line = window.innerHeight * 0.86;
        const waiting: HTMLElement[] = [];
        for (const el of pending) {
          if (el.getBoundingClientRect().top < line) el.classList.add("is-in");
          else waiting.push(el);
        }
        pending = waiting;
      }

      const max = document.body.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      root.style.setProperty(
        "--scroll",
        (max > 0 ? Math.min(1, Math.max(0, y / max)) : 0).toFixed(4),
      );
      root.style.setProperty("--sy", String(Math.round(y)));

      /* the bar has to read against whatever it is standing over, measured at
         its own midline rather than at the top of the viewport */
      let onLight = false;
      for (const b of lights) {
        const r = b.getBoundingClientRect();
        if (r.top <= 34 && r.bottom >= 34) {
          onLight = true;
          break;
        }
      }
      if (onLight !== wasLight) {
        wasLight = onLight;
        root.classList.toggle("bar-light", onLight);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
