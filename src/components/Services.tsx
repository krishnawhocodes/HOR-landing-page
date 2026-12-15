"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { Container, Eyebrow, btnLight, h2, screen } from "./ui";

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
  "flex h-11 w-11 items-center justify-center border border-ink/20 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-25";

// One card per slide: full width minus a peek on phones, two on tablets, three on desktop.
const slide =
  "w-[86%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]";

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
              <Eyebrow index="01">What we do</Eyebrow>
              {arrows("flex lg:hidden")}
            </div>
            <h2 className={`mt-4 ${h2} max-sm:tiny:mt-3 max-sm:tiny:text-[2rem]`}>
              Everything your brand needs, under one roof.
            </h2>
          </div>
          <div className="hidden shrink-0 flex-col items-end gap-5 lg:flex">
            <p className="max-w-sm text-right text-[15px] leading-relaxed text-muted">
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
          className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-1 [scrollbar-width:none] max-sm:tiny:mt-5 lg:mt-12 [@media(max-height:820px)]:lg:mt-7 [&::-webkit-scrollbar]:hidden"
        >
          {services.map((s, i) => (
            <article key={s.title} className={`${slide} group flex flex-col`}>
              <div className="h-[clamp(150px,25svh,290px)] overflow-hidden bg-sand [@media(max-height:760px)]:h-[140px] max-sm:tiny:h-[104px]">
                <img
                  src={s.image}
                  alt={s.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex-1 border-b border-line pb-5 pt-5 transition-colors duration-300 group-hover:border-ink max-sm:tiny:pb-3 max-sm:tiny:pt-3">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[1.6rem] font-medium leading-[1.1]">{s.title}</h3>
                  <span className="text-[11px] tracking-[0.2em] text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1 font-display text-lg italic text-muted">{s.tagline}</p>
                <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-[13px] text-ink/70">
                  {s.items.map((item, j) => (
                    <li key={item}>
                      {item}
                      {j < s.items.length - 1 ? (
                        <span aria-hidden="true" className="ml-2 text-ink/25">
                          /
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          <div className={`${slide} flex flex-col justify-between gap-8 bg-ink p-8 text-white`}>
            <div>
              <Eyebrow light>Custom requirement</Eyebrow>
              <p className="mt-5 font-display text-[2.1rem] font-medium leading-[1.05]">
                Share your design or reference. We&rsquo;ll build it.
              </p>
            </div>
            <a href="#contact" className={`${btnLight} self-start`}>
              Share your requirement
              <Icon name="arrow" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
