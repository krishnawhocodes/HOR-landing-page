"use client";

import { useEffect, useRef, useState } from "react";
import { onScroll, reduced, span } from "@/lib/scroll";

/**
 * The assembly.
 *
 * Five flat pattern pieces, scattered in space, that fold into one garment as
 * you scroll. It is the only 3D on the site and this is the right place for
 * it, because it is literally what the floor does: cut parts in, one thing
 * out.
 *
 * The maths here is one number. Scroll position becomes `--p`, 0 to 1, set on
 * the scene; every piece interpolates its own scatter against it in CSS with
 * calc(). Nothing is animated in JavaScript, so the whole thing runs on the
 * compositor and survives a dropped frame without tearing.
 */

/** where each piece sits before it is joined, and how deep it rests after */
const PIECES = [
  {
    k: "back",
    d: { "--dx": "0px", "--dy": "-52px", "--dz": "-200px", "--rx": "26deg", "--rz": "-7deg", "--z0": "-3px" },
    art: (
      <>
        <path className="cut" d="M74 56 L90 56 Q100 62 110 56 L126 56 L128 166 L72 166 Z" />
        <path className="mark" d="M100 62 L100 166" />
        <path className="seam" d="M74 56 L126 56" />
      </>
    ),
  },
  {
    k: "sleeve-l",
    d: { "--dx": "-280px", "--dy": "-26px", "--dz": "60px", "--ry": "58deg", "--rz": "-22deg", "--z0": "-1.5px" },
    art: (
      <>
        <path className="cut" d="M74 58 Q58 62 44 78 L52 106 L78 98 Z" />
        <path className="mark" d="M60 70 L66 94" />
        <path className="seam" d="M74 58 L78 98" />
      </>
    ),
  },
  {
    k: "sleeve-r",
    d: { "--dx": "280px", "--dy": "26px", "--dz": "60px", "--ry": "-58deg", "--rz": "22deg", "--z0": "-1.5px" },
    art: (
      <>
        <path className="cut" d="M126 58 Q142 62 156 78 L148 106 L122 98 Z" />
        <path className="mark" d="M140 70 L134 94" />
        <path className="seam" d="M126 58 L122 98" />
      </>
    ),
  },
  {
    k: "front",
    d: { "--dx": "0px", "--dy": "76px", "--dz": "150px", "--rx": "-20deg", "--rz": "6deg", "--z0": "0px" },
    art: (
      <>
        <path className="cut" d="M74 58 L90 58 Q100 72 110 58 L126 58 L128 168 L72 168 Z" />
        <path className="mark" d="M72 168 L128 168" />
        <path className="seam" d="M74 58 L72 168 M126 58 L128 168" />
      </>
    ),
  },
  {
    k: "collar",
    d: { "--dx": "0px", "--dy": "-190px", "--dz": "210px", "--rx": "52deg", "--z0": "1px" },
    art: (
      <>
        <path className="cut" d="M88 57 Q100 71 112 57 L112 51 Q100 65 88 51 Z" />
        <path className="seam" d="M88 57 Q100 71 112 57" />
      </>
    ),
  },
] as const;

const STEPS = [
  { k: "Cut", v: "Five pieces, one marker" },
  { k: "Joined", v: "Shoulders, then sleeves, then sides" },
  { k: "Finished", v: "Neck bound, hem closed" },
];

/* the same width at which the floor pins: the page should not have a band
   where one section pins and the other does not */
const PINNED = "(min-width: 1100px)";

/* slow at both ends, quick through the middle: the pieces leave their
   scattered positions reluctantly and settle without a bounce */
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export default function Assembly() {
  const track = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t = track.current;
    const s = scene.current;
    if (!t || !s) return;

    if (reduced()) {
      s.style.setProperty("--p", "1");
      setStep(STEPS.length - 1);
      return;
    }

    let wasStep = -1;

    const read = () => {
      const r = t.getBoundingClientRect();
      const vh = window.innerHeight;

      /* Pinned, the scroll distance is the track itself. Unpinned, there is no
         extra distance to spend, so the garment closes across the span in
         which the section crosses the viewport. */
      const run = window.matchMedia(PINNED).matches
        ? span(-r.top, 0, t.offsetHeight - vh)
        : span(r.top, vh * 0.85, -r.height * 0.35);

      const p = ease(run);
      s.style.setProperty("--p", p.toFixed(4));

      const i = p < 0.34 ? 0 : p < 0.78 ? 1 : 2;
      if (i !== wasStep) {
        wasStep = i;
        setStep(i);
      }
    };

    return onScroll(read);
  }, []);

  return (
    <div className="asm-track" ref={track}>
      <div className="asm-stage">
        <div className="wrap wrap--rail asm-in">
          <div className="asm-say">
            <p className="tag">The join</p>
            <h2 className="h2">
              Five flat pieces,
              <br />
              one <span className="em">garment</span>.
            </h2>
            <p className="copy">
              Nothing on this floor is moulded or printed into shape. A garment
              is parts cut flat and then joined in an order that construction
              decides — not the order that looks quickest. Scroll, and watch it
              close.
            </p>

            <ol className="asm-steps">
              {STEPS.map((s, i) => (
                <li
                  className={`asm-step${i <= step ? " on" : ""}`}
                  key={s.k}
                  aria-current={i === step ? "step" : undefined}
                >
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    {s.k} — {s.v}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="asm-scene" ref={scene}>
            <div className="asm-grid" />
            <div className="asm-world">
              {PIECES.map((p) => (
                <div
                  className="pane"
                  key={p.k}
                  style={p.d as React.CSSProperties}
                >
                  {/* cropped to the garment bounds, so it fills the scene */}
                    <svg viewBox="30 38 140 142" role="presentation">
                    {p.art}
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
