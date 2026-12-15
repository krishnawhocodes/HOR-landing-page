import Icon from "./Icon";
import { Container, SectionHead, btnDark } from "./ui";
import { site, whatsapp } from "@/lib/site";

// The collection — Product Catalogue PDF, page 2.
const products = [
  { name: "Oversize T-shirts", note: "Relaxed / streetwear", image: "/images/p-oversize.webp" },
  { name: "Hoodies", note: "Pullover / relaxed", image: "/images/p-hoodies.webp" },
  { name: "Crop tops", note: "Graphic & solid / fitted", image: "/images/p-crop-tops.webp" },
  { name: "Tank tops", note: "Essential / fitted", image: "/images/p-tank-tops.webp" },
  { name: "Graphic shorts", note: "Graphic / casual", image: "/images/p-shorts.webp" },
  { name: "Knitwear", note: "Ribbed / fitted", image: "/images/p-knitwear.webp" },
];

export default function Products() {
  return (
    <section id="products" className="bg-cream py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHead
          eyebrow="Our collection"
          title="Bulk-ready styles, ready for your label."
          intro="Clean silhouettes. Strong identity. Pick a style and make it yours."
        />

        <ul className="mt-10 grid grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-4 sm:gap-y-8 lg:mt-12 lg:grid-cols-6">
          {products.map((p) => (
            <li key={p.name} className="group">
              <div className="aspect-[3/4] overflow-hidden rounded-xl bg-sand">
                <img
                  src={p.image}
                  alt={p.name}
                  width={600}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-3 text-sm font-semibold">{p.name}</p>
              <p className="mt-0.5 text-xs text-muted">{p.note}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col gap-6 rounded-2xl border border-line bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-olive">
              Minimum order
            </p>
            <p className="mt-2 font-display text-[1.75rem] leading-tight">
              {site.moq}
            </p>
          </div>
          <a
            href={whatsapp("Hi House of Rivaem, please share your product catalogue.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnDark} self-start md:self-auto`}
          >
            Request the full catalogue
            <Icon name="arrow" />
          </a>
        </div>
      </Container>
    </section>
  );
}
