"use client";

import { useEffect, useRef, useState } from "react";
import Mark from "@/components/Mark";

const LINKS = [
  { href: "#floor", k: "The floor" },
  { href: "#join", k: "The join" },
  { href: "#spec", k: "Spec it" },
  { href: "#benches", k: "The benches" },
  { href: "#drippr", k: "On Drippr" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  /* While the menu is up it owns the screen: Escape closes it, the page
     underneath does not scroll, and focus cannot wander out of it. */
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burger.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const can = panel.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!can.length) return;
      const first = can[0];
      const last = can[can.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    panel.current?.querySelector<HTMLElement>("a[href]")?.focus();

    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="bar">
        {/* Two inkings of one mark. The file the client supplied is painted
            on white, so it is keyed out and re-inked: paper strokes for the
            dark page, ink strokes for where the bar crosses the paper band.
            The bar already knows which it is standing on. */}
        <a className="bar-mark" href="#top" aria-label="House of Rivaem, top">
          <Mark
            name="hor"
            ext="webp"
            widths={[240, 480]}
            ratio={[880, 380]}
            alt=""
            sizes="(max-width: 1100px) 104px, 136px"
            className="bar-mark-dark"
            priority
          />
          <Mark
            name="hor-ink"
            ext="webp"
            /* only ever drawn at 136px, so it is cut smaller than the other */
            widths={[160, 320]}
            ratio={[880, 380]}
            alt=""
            sizes="(max-width: 1100px) 104px, 136px"
            className="bar-mark-light"
          />
        </a>

        <nav className="bar-links" aria-label="Sections">
          {LINKS.map((l) => (
            <a className="bar-link" href={l.href} key={l.href}>
              {l.k}
            </a>
          ))}
        </nav>

        <a className="btn btn--solid bar-act" href="#close">
          Start a project
          <span className="btn-arrow" aria-hidden="true">
            &rarr;
          </span>
        </a>

        <button
          type="button"
          className="bar-burger"
          ref={burger}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>

      <div
        className="menu"
        id="menu"
        ref={panel}
        data-open={open ? "" : undefined}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Sections">
          {LINKS.map((l, i) => (
            <a
              className="menu-link"
              href={l.href}
              key={l.href}
              style={{ "--i": i } as React.CSSProperties}
              onClick={() => setOpen(false)}
            >
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              {l.k}
            </a>
          ))}
          <a
            className="menu-link"
            href="#close"
            style={{ "--i": LINKS.length } as React.CSSProperties}
            onClick={() => setOpen(false)}
          >
            <span className="num">{String(LINKS.length + 1).padStart(2, "0")}</span>
            Start a project
          </a>
        </nav>
      </div>
    </>
  );
}
