"use client";

import { useEffect, useRef } from "react";
import { Container } from "./ui";

const links = [
  { href: "#services", label: "What we do" },
  { href: "#products", label: "Collection" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);

/**
 * Westside-style header. At the top of the page the logo sits large in the hero.
 * As you scroll, a floating copy of it slides and shrinks into the navbar's
 * top-left slot while the bar fills with ivory. The logo is always shown in its
 * registered colours; it is never recoloured.
 *
 * Smoothness: the logo only ever moves and scales (transform), never resizes,
 * and its position is a straight line between the two measured spots. Browsers
 * with scroll-driven animations run that line on the compositor, locked to the
 * scroll position (see globals.css). Others get the same maths in rAF.
 */
export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const flyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const slot = slotRef.current;
    const fly = flyRef.current;
    if (!header || !slot || !fly) return;

    const root = document.documentElement;
    const heroLogo = document.getElementById("hero-logo");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compositor =
      typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()");

    let mode: "css" | "js" | null = null;
    let x0 = 0, y0 = 0, w0 = 1, x1 = 0, y1 = 0, k = 1;
    let travel = 1; // scroll distance over which the logo makes the trip
    let frame = 0;

    const measure = () => {
      if (heroLogo) {
        const r = heroLogo.getBoundingClientRect();
        x0 = r.left;
        y0 = r.top + window.scrollY; // where it sits with the page scrolled to the top
        w0 = r.width || 1;
      }
      const e = slot.getBoundingClientRect();
      x1 = e.left;
      y1 = e.top;
      k = e.width / w0;
      // Move with the page while there is room, so the logo stays in step with
      // the hero; on short screens stretch the trip so it never feels abrupt.
      travel = Math.max(y0 - y1, 240);

      fly.style.width = `${w0}px`;
      const s = root.style;
      s.setProperty("--fly-x0", `${x0}px`);
      s.setProperty("--fly-y0", `${y0}px`);
      s.setProperty("--fly-x1", `${x1}px`);
      s.setProperty("--fly-y1", `${y1}px`);
      s.setProperty("--fly-k", String(k));
      s.setProperty("--fly-travel", `${travel}px`);
    };

    const render = () => {
      frame = 0;
      const p = heroLogo ? clamp01(window.scrollY / travel) : 1;
      if (mode === "js") {
        const x = x0 + (x1 - x0) * p;
        const y = y0 + (y1 - y0) * p;
        fly.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${1 + (k - 1) * p})`;
        const f = clamp01((p - 0.75) / 0.25);
        header.style.backgroundColor = `rgb(247 245 240 / ${0.97 * f})`;
        header.style.borderBottomColor = `rgb(226 222 213 / ${f})`;
      }
      header.dataset.solid = p >= 0.9 ? "1" : "0";
    };

    const setup = () => {
      measure(); // variables first, so the logo never paints at an undefined spot
      mode = !heroLogo || reduce.matches ? null : compositor ? "css" : "js";
      if (mode) root.dataset.flylogo = mode;
      else delete root.dataset.flylogo;
      if (mode !== "js") {
        fly.style.transform = "";
        header.style.backgroundColor = "";
        header.style.borderBottomColor = "";
      }
      render();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    setup();

    // Re-measure whenever the hero's layout can change: resize, fonts, images.
    const ro = new ResizeObserver(() => setup());
    if (heroLogo?.parentElement) ro.observe(heroLogo.parentElement);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", setup);
    reduce.addEventListener("change", setup);
    document.fonts?.ready.then(setup);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", setup);
      reduce.removeEventListener("change", setup);
      delete root.dataset.flylogo;
    };
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        data-solid="0"
        className="site-header fixed inset-x-0 top-0 z-50"
      >
        <Container className="flex h-[68px] items-center justify-between gap-6">
          <a href="#top" aria-label="House of Rivaem, back to top" className="shrink-0">
            {/* The floating logo lands exactly on this box (logo ratio 1200:525). */}
            <span ref={slotRef} className="relative block h-[42px] w-[96px] sm:h-[49px] sm:w-[112px]">
              <img
                src="/images/hor-logo.webp"
                alt=""
                width={1200}
                height={525}
                className="slot-logo absolute inset-0 h-full w-full"
              />
            </span>
          </a>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-9 text-[11px] font-medium uppercase tracking-[0.22em]">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-ink/70 transition-colors duration-300 hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center border border-ink bg-ink px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-transparent hover:text-ink"
          >
            Get a quote
          </a>
        </Container>
      </header>

      <div ref={flyRef} aria-hidden="true" className="fly-logo z-[60]">
        <img
          src="/images/hor-logo.webp"
          alt=""
          width={1200}
          height={525}
          className="block h-auto w-full"
        />
      </div>
    </>
  );
}
