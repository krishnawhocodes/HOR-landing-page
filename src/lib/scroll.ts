/**
 * One scroll listener for the whole page.
 *
 * Three separate parts of this site read the scroll position -- the thread and
 * the bar, the floor's pinned stage, and the assembly -- and each of them
 * wants to run on the same frame. Giving each its own listener means three
 * independent rAF loops competing for the same paint; this gives them one.
 *
 * The read is rAF-throttled, so the browser coalesces a burst of scroll events
 * into a single pass, and every subscriber sees the same scroll position.
 */
type Reader = () => void;

const readers = new Set<Reader>();
let frame = 0;

function flush() {
  frame = 0;
  for (const read of readers) read();
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(flush);
}

export function onScroll(read: Reader): () => void {
  if (readers.size === 0) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
  }
  readers.add(read);
  read();

  return () => {
    readers.delete(read);
    if (readers.size === 0) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}

/** 0 at `from`, 1 at `to`, clamped. */
export function span(value: number, from: number, to: number): number {
  if (to === from) return 0;
  return Math.min(1, Math.max(0, (value - from) / (to - from)));
}

export const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
