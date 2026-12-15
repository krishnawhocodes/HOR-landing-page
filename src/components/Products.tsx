import Icon from "./Icon";
import { Container, SectionHead, btnPrimary, screen } from "./ui";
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
          index="02"
          eyebrow="Our collection"
          title="Bulk-ready styles, ready for your label."
          intro="Clean silhouettes. Strong identity. Pick a style and make it yours."
        />

        <ul className="mt-7 grid grid-cols-3 gap-x-3 gap-y-5 max-sm:short:mt-4 max-sm:tiny:gap-y-3 sm:gap-x-4 sm:gap-y-6 lg:mt-10 lg:grid-cols-6">
          {products.map((p) => (
            <li key={p.name} className="group">
              <div className="aspect-[3/4] max-h-[22svh] w-full overflow-hidden bg-sand max-sm:tiny:max-h-[16svh] lg:max-h-[34svh]">
                <img
                  src={p.image}
                  alt={p.name}
                  width={600}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-2.5 text-[10px] font-medium uppercase leading-snug tracking-[0.16em] sm:mt-3 sm:text-[11px] sm:tracking-[0.2em]">
                {p.name}
              </p>
              <p className="mt-1 hidden text-xs text-muted sm:block">{p.note}</p>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex items-center justify-between gap-4 border-y border-line py-4 max-sm:short:mt-4 sm:py-5 lg:mt-10">
          <p className="flex flex-col gap-y-1 sm:flex-row sm:items-baseline sm:gap-x-5">
            <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-muted sm:text-[11px]">
              Minimum order
            </span>
            <span className="font-display text-[1.6rem] font-medium leading-none sm:text-3xl">{site.moq}</span>
          </p>
          <a
            href={whatsapp("Hi House of Rivaem, please share your product catalogue.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnPrimary} shrink-0 max-sm:px-4 max-sm:tracking-[0.14em]`}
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
