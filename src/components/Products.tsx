import Icon from "./Icon";
import { Container, SectionHead, btnDark, screen } from "./ui";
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
    <section id="products" className={`${screen} bg-cream py-8 max-sm:short:py-5 sm:py-10 lg:py-12 [@media(max-height:760px)]:lg:py-6`}>
      <Container>
        <SectionHead
          eyebrow="Our collection"
          title="Bulk-ready styles, ready for your label."
          intro="Clean silhouettes. Strong identity. Pick a style and make it yours."
        />

        <ul className="mt-6 max-sm:short:mt-4 grid grid-cols-3 gap-x-3 gap-y-5 max-sm:tiny:gap-y-3 sm:gap-x-4 sm:gap-y-6 lg:mt-10 lg:grid-cols-6">
          {products.map((p) => (
            <li key={p.name} className="group">
              <div className="aspect-[3/4] max-h-[23svh] max-sm:tiny:max-h-[17svh] lg:max-h-[34svh] w-full overflow-hidden rounded-xl bg-sand">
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
              <p className="mt-2 text-sm font-semibold leading-tight sm:mt-3">{p.name}</p>
              <p className="mt-0.5 hidden text-xs text-muted sm:block">{p.note}</p>
            </li>
          ))}
        </ul>

        <div className="mt-6 max-sm:short:mt-4 flex items-center justify-between gap-4 rounded-2xl border border-line bg-white p-4 sm:p-5 sm:px-7 lg:mt-10">
          <p className="flex flex-col gap-y-0.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-olive sm:text-xs">
              Minimum order
            </span>
            <span className="font-display text-xl leading-tight sm:text-2xl">{site.moq}</span>
          </p>
          <a
            href={whatsapp("Hi House of Rivaem, please share your product catalogue.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnDark} shrink-0 px-4 sm:px-6`}
          >
            <span className="sm:hidden">Catalogue</span>
            <span className="hidden sm:inline">Request the full catalogue</span>
            <Icon name="arrow" />
          </a>
        </div>
      </Container>
    </section>
  );
}
