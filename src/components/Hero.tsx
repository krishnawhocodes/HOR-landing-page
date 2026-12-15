import Icon from "./Icon";
import { Container, Eyebrow, btnPrimary, btnSecondary } from "./ui";
import { site, whatsapp } from "@/lib/site";

// "Why brands partner with us" — B2B Service PDF, page 2.
const reasons = [
  { title: "Low MOQ", text: "50 pcs / single colour" },
  { title: "End-to-end", text: "Apparel, decoration, branding & packaging" },
  { title: "Custom production", text: "Built around your requirements" },
  { title: "Brand-ready finish", text: "Labels, tags, prints & packing" },
  { title: "One partner", text: "One workflow, product to finish" },
];

export default function Hero() {
  return (
    <section id="top" className="bg-cream">
      <Container className="grid items-center gap-12 pb-14 pt-12 lg:grid-cols-12 lg:gap-16 lg:pb-16 lg:pt-16">
        <div className="lg:col-span-6">
          <Eyebrow>B2B apparel partner · New Delhi</Eyebrow>

          <h1 className="mt-5 font-display text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.02] tracking-[-0.015em]">
            Apparel manufacturing &amp; branding solutions.
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            From production to the final branded finish. One partner for fashion
            brands, startups and retailers.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className={btnPrimary}>
              Get a quote
              <Icon name="arrow" />
            </a>
            <a
              href={whatsapp("Hi House of Rivaem, I'd like to discuss a bulk order.")}
              target="_blank"
              rel="noopener noreferrer"
              className={btnSecondary}
            >
              <Icon name="chat" />
              WhatsApp us
            </a>
          </div>

          <p className="mt-6 text-sm text-muted">
            Minimum order:{" "}
            <strong className="font-semibold text-ink">{site.moq}</strong>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
          <img
            src="/images/hero-oversize.webp"
            alt="Oversized graphic T-shirt"
            width={750}
            height={1000}
            fetchPriority="high"
            className="aspect-[3/4] w-full rounded-2xl bg-sand object-cover"
          />
          <img
            src="/images/hero-hoodie.webp"
            alt="Black pullover hoodie"
            width={750}
            height={1000}
            fetchPriority="high"
            className="aspect-[3/4] w-full rounded-2xl bg-sand object-cover"
          />
        </div>
      </Container>

      <Container>
        <ul className="grid grid-cols-2 border-t border-line md:grid-cols-3 lg:grid-cols-5">
          {reasons.map((r, i) => (
            <li key={r.title} className="py-4 pr-4 sm:py-6 sm:pr-6">
              <span className="text-xs font-semibold text-olive">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-1.5 font-semibold">{r.title}</p>
              <p className="mt-1 text-sm text-muted">{r.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
