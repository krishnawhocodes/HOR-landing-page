import Icon from "./Icon";
import { Container, SectionHead, btnPrimary } from "./ui";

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

export default function Services() {
  return (
    <section id="services" className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHead
          eyebrow="What we do"
          title="Everything your brand needs, under one roof."
          intro="Manufacturing, OEM, printing, embroidery and packaging. Use one service or all of them."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="group overflow-hidden rounded-2xl border border-line bg-cream transition-[border-color,box-shadow] duration-300 hover:border-ink/25 hover:shadow-[0_12px_32px_-16px_rgba(21,21,21,0.25)]"
            >
              <div className="aspect-[16/9] overflow-hidden bg-sand sm:aspect-[4/3]">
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
              <div className="p-6">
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

          <div className="flex flex-col justify-between gap-10 rounded-2xl bg-ink p-8 text-white">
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
