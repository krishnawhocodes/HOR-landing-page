"use client";

import { useEffect, useRef } from "react";
import { Container, btnPrimary } from "./ui";

const links = [
  { href: "#services", label: "What we do" },
  { href: "#products", label: "Products" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/**
 * Westside-style header. At the top of the page the logo sits large in the hero
 * on a white disc. As you scroll, a floating copy of it shrinks and glides into
 * the navbar's top-left slot, the disc fades away and the bar fills with cream.
 * Everything is driven by one scroll-linked value; nothing animates on its own.
 */
export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const flyRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const slot = slotRef.current;
    const fly = flyRef.current;
    const disc = discRef.current;
    if (!header || !slot || !fly || !disc) return;

    const root = document.documentElement;
    const heroLogo = document.getElementById("hero-logo");
    const hero = document.getElementById("top");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let start = { x: 0, y: 0, w: 0 }; // hero logo, page coordinates
    let end = { x: 0, y: 0, w: 0 }; // navbar slot, viewport coordinates
    let travel = 1; // scroll distance over which the logo makes the trip
    let frame = 0;

    const measure = () => {
      if (heroLogo) {
        const r = heroLogo.getBoundingClientRect();
        start = { x: r.left, y: r.top + window.scrollY, w: r.width };
      }
      const e = slot.getBoundingClientRect();
      end = { x: e.left, y: e.top, w: e.width };
      travel = Math.max(220, (hero?.offsetHeight ?? 800) * 0.45);
    };

    const render = () => {
      frame = 0;
      const s = window.scrollY;
      let p = heroLogo ? clamp01(s / travel) : 1;
      if (reduce.matches) p = p < 0.5 ? 0 : 1; // no glide, just a switch

      const t = easeInOut(p);
      const fromY = start.y - s; // where the hero logo is on screen right now
      const x = start.x + (end.x - start.x) * t;
      const y = fromY + (end.y - fromY) * t;
      const w = start.w + (end.w - start.w) * t;
      fly.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      fly.style.width = `${w}px`;

      // The bar fills in over the last part of the trip, as the disc fades out.
      const fill = clamp01((p - 0.55) / 0.45);
      disc.style.opacity = String(1 - fill);
      header.style.backgroundColor = `rgba(246, 243, 236, ${0.94 * fill})`;
      header.style.borderBottomColor = `rgba(226, 220, 205, ${fill})`;
      header.dataset.solid = fill > 0.5 ? "1" : "0";
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onResize = () => {
      measure();
      render();
    };

    measure();
    render();
    root.dataset.flylogo = "on"; // hides the static hero logo, shows the floating one

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);
    reduce.addEventListener("change", onResize);
    document.fonts?.ready.then(onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      reduce.removeEventListener("change", onResize);
      delete root.dataset.flylogo;
    };
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        data-solid="0"
        className="group fixed inset-x-0 top-0 z-50 border-b border-transparent data-[solid=1]:backdrop-blur-md"
      >
        <Container className="flex h-[68px] items-center justify-between gap-6">
          <a href="#top" aria-label="House of Rivaem, back to top" className="shrink-0">
            {/* The floating logo lands exactly on this box. */}
            <span ref={slotRef} className="block h-10 w-[93px]" />
          </a>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-8 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/85 transition-colors hover:text-white group-data-[solid=1]:text-muted group-data-[solid=1]:hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="#contact" className={`${btnPrimary} px-5 py-2.5`}>
            Get a quote
          </a>
        </Container>
      </header>

      <div
        ref={flyRef}
        aria-hidden="true"
        className="fly-logo pointer-events-none fixed left-0 top-0 z-[60] w-0"
      >
        <div
          ref={discRef}
          className="absolute left-1/2 top-1/2 aspect-square w-[128.2%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]"
        />
        <img
          src="/images/hor-logo.webp"
          alt=""
          width={480}
          height={208}
          className="relative block h-auto w-full"
        />
      </div>
    </>
  );
}
