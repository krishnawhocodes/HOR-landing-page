"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { Container, Eyebrow, btnPrimary, screen } from "./ui";

// Capabilities — B2B Service PDF, pages 3 to 7.
const services = [
  {
    title: "Apparel Manufacturing",
    tagline: "Premium quality. Custom made.",
    image: "/images/svc-apparel.webp",
    alt: "Ribbed knit turtleneck",
    items: [
      "T-shirts",
      "Oversized & streetwear",
      "Hoodies & sweatshirts",
      "Joggers & track pants",
      "Shorts",
      "Polo T-shirts",
      "Co-ord sets",
      "Custom lifestyle apparel",
    ],
  },
  {
    title: "Private Label & Custom Design",
    tagline: "Your brand. Our expertise.",
    image: "/images/svc-private-label.webp",
    alt: "Folds of beige and olive fabric",
    items: ["Private label manufacturing", "White label production", "Custom product designing"],
  },
  {
    title: "Printing & Decoration",
    tagline: "Sharp detail. Lasting impact.",
    image: "/images/svc-printing.webp",
    alt: "Garment printer printing a graphic on a T-shirt",
    items: ["DTF", "Screen", "Puff", "HD", "Silicone", "Heat transfer", "Custom graphics"],
  },
  {
    title: "Embroidery & Branding",
    tagline: "Details that define your brand.",
    image: "/images/svc-embroidery.webp",
    alt: "Embroidered sweatshirt with woven labels and a hang tag",
    items: ["Embroidery", "Neck labels", "Woven labels", "Hang tags", "Custom branding"],
  },
  {
    title: "Packaging & Finishing",
    tagline: "Finished with care. Delivered with pride.",
    image: "/images/svc-packaging.webp",
    alt: "Branded mailer box, tissue wrap, tags and poly bag",
    items: ["Custom packaging", "Branded packaging", "Custom poly bags", "Finishing & packing"],
  },
];

const arrowBtn =
  "flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30";

// One card per slide: full width minus a peek on phones, two on tablets, three on desktop.
const slide =
  "w-[86%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]";

export default function Services() {
  const track = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = track.current;
    update();
    window.addEventListener("resize", update);
    el?.addEventListener("scrollend", update);
    return () => {
      window.removeEventListener("resize", update);
      el?.removeEventListener("scrollend", update);
    };
  }, [update]);

  // Move one "page" of cards (3 on desktop, 2 on tablet, 1 on phone) and land exactly on a card edge.
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const perPage = Math.max(1, Math.round(el.clientWidth / step));
    const current = Math.round(el.scrollLeft / step);
    const target = Math.min(Math.max(current + dir * perPage, 0), cards.length - perPage);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: cards[target].offsetLeft - cards[0].offsetLeft, behavior: reduce ? "auto" : "smooth" });
  };

  // Rendered twice: beside the label on phones, under the intro on desktop.
  // Only one is ever displayed, so screen readers only ever meet one pair.
  const arrows = (className: string) => (
    <div className={`gap-2 ${className}`}>
      <button type="button" onClick={() => go(-1)} disabled={!canPrev} aria-label="Previous services" className={arrowBtn}>
        <Icon name="arrowLeft" />
      </button>
      <button type="button" onClick={() => go(1)} disabled={!canNext} aria-label="Next services" className={arrowBtn}>
        <Icon name="arrow" />
      </button>
    </div>
  );

  return (
    <section id="services" className={`${screen} bg-white py-10 max-sm:tiny:py-5 sm:py-12 lg:py-16 [@media(max-height:820px)]:lg:py-10 [@media(max-height:760px)]:lg:py-7`}>
      <Container>
        <div className="flex items-end justify-between gap-6">
          <div className="w-full max-w-2xl">
            <div className="flex items-center justify-between gap-4">
              <Eyebrow>What we do</Eyebrow>
              {arrows("flex lg:hidden")}
            </div>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] max-sm:tiny:mt-3 max-sm:tiny:text-[1.75rem] leading-[1.05] tracking-[-0.01em]">
              Everything your brand needs, under one roof.
            </h2>
          </div>
          <div className="hidden shrink-0 flex-col items-end gap-4 lg:flex">
            <p className="max-w-sm text-right text-base text-muted">
              Manufacturing, OEM, printing, embroidery and packaging. Use one
              service or all of them.
            </p>
            {arrows("flex")}
          </div>
        </div>

        <div
          ref={track}
          onScroll={update}
          tabIndex={0}
          role="region"
          aria-label="Our services"
          className="mt-8 max-sm:tiny:mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] lg:mt-10 [@media(max-height:820px)]:lg:mt-6 [&::-webkit-scrollbar]:hidden"
        >
          {services.map((s, i) => (
            <article
              key={s.title}
              className={`${slide} group flex flex-col overflow-hidden rounded-2xl border border-line bg-cream transition-colors duration-300 hover:border-ink/25`}
            >
              <div className="h-[clamp(140px,22svh,250px)] overflow-hidden bg-sand [@media(max-height:760px)]:h-[136px] max-sm:tiny:h-[100px]">
                <img
                  src={s.image}
                  alt={s.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5 max-sm:tiny:p-4 lg:p-6">
                <span className="text-xs font-semibold text-olive">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.tagline}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-white px-3 py-1 text-xs text-ink/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          <div className={`${slide} flex flex-col justify-between gap-10 rounded-2xl bg-ink p-8 text-white`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lime">
                Custom requirement?
              </p>
              <p className="mt-4 font-display text-[2rem] leading-[1.1]">
                Share your design or reference. We&rsquo;ll build it.
              </p>
            </div>
            <a href="#contact" className={`${btnPrimary} self-start`}>
              Share your requirement
              <Icon name="arrow" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
