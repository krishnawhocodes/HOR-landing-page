"use client";

import { useEffect } from "react";
import { onScroll, reduced } from "@/lib/scroll";

/**
 * The page's motion, minus the two pinned sections which run their own maths.
 *
 * It does four things: marks blocks in as they arrive, publishes scroll
 * progress for the thread, keeps the bar readable over whatever it is
 * standing on, and moves the light in the opening toward the pointer.
 *
 * The marking is a sweep, not an IntersectionObserver. An observer only fires
 * when intersection *changes*, so a block the reader jumps straight past -- an
 * anchor jump, a fast wheel, a restored scroll position -- can go from below
 * the fold to above it without ever reporting itself, and then stays hidden
 * for the rest of the session. A sweep cannot miss: anything above the line is
 * in, however it got there.
 *
 * Everything degrades. Every reveal rule is scoped to html.js, which is added
 * here, so a page with no script renders fully composed.
 */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");

    const marks = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal], [data-draw]"),
    );
    const bar = document.querySelector<HTMLElement>(".bar");
    const lights = Array.from(
      document.querySelectorAll<HTMLElement>("[data-light]"),
    );
    const where = document.querySelector<HTMLElement>(".thread-where");
    const places = Array.from(
      document.querySelectorAll<HTMLElement>("[data-where]"),
    );

    if (reduced()) {
      marks.forEach((el) => el.classList.add("on"));
      root.style.setProperty("--scroll", "0");
      return;
    }

    let pending = marks;
    let wasLight = false;
    let wasStuck = false;
    let lastPlace = "";
    let idle = 0;

    const read = () => {
      const vh = window.innerHeight;
      const y = window.scrollY;

      /* --- bring blocks in --- */
      if (pending.length) {
        const line = vh * 0.88;
        const waiting: HTMLElement[] = [];
        for (const el of pending) {
          if (el.getBoundingClientRect().top < line) el.classList.add("on");
          else waiting.push(el);
        }
        pending = waiting;
      }

      /* --- publish progress for the thread --- */
      const max = document.body.scrollHeight - vh;
      root.style.setProperty(
        "--scroll",
        (max > 0 ? Math.min(1, Math.max(0, y / max)) : 0).toFixed(4),
      );

      /* --- the bar --- */
      if (bar) {
        const stuck = y > 24;
        if (stuck !== wasStuck) {
          wasStuck = stuck;
          bar.classList.toggle("is-stuck", stuck);
        }
        /* measured at the bar's own midline, not at the top of the viewport */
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
          bar.classList.toggle("is-light", onLight);
          /* the thread inverts with it: a white hairline and an acid line are
             both invisible on paper */
          root.classList.toggle("on-light", onLight);
        }
      }

      /* --- what the thread has reached --- */
      if (where) {
        const mid = vh * 0.5;
        let place = "";
        for (const p of places) {
          const r = p.getBoundingClientRect();
          if (r.top <= mid && r.bottom >= mid) {
            place = p.dataset.where || "";
            break;
          }
        }
        if (place && place !== lastPlace) {
          lastPlace = place;
          where.textContent = place;
        }
        root.classList.add("is-moving");
        window.clearTimeout(idle);
        idle = window.setTimeout(
          () => root.classList.remove("is-moving"),
          1400,
        );
      }
    };

    const stop = onScroll(read);
    return () => {
      stop();
      window.clearTimeout(idle);
      root.classList.remove("is-moving");
    };
  }, []);

  /* The light in the opening follows the pointer, on fine pointers only: on a
     touch screen there is nothing to follow and the listener would never fire.
     It writes two custom properties and repaints one gradient. */
  useEffect(() => {
    if (reduced()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const open = document.querySelector<HTMLElement>(".open");
    const light = document.querySelector<HTMLElement>(".open-light");
    if (!open || !light) return;

    let frame = 0;
    let x = 50;
    let y = 42;

    const paint = () => {
      frame = 0;
      light.style.setProperty("--mx", `${x}%`);
      light.style.setProperty("--my", `${y}%`);
    };

    const move = (e: PointerEvent) => {
      const r = open.getBoundingClientRect();
      x = ((e.clientX - r.left) / r.width) * 100;
      y = ((e.clientY - r.top) / r.height) * 100;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    open.addEventListener("pointermove", move, { passive: true });
    return () => {
      open.removeEventListener("pointermove", move);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
