import Icon from "./Icon";
import { Container, btnPrimary, btnSecondary } from "./ui";
import { whatsapp } from "@/lib/site";

// "Why brands partner with us" — B2B Service PDF, page 2.
const reasons = [
  { title: "Low MOQ", text: "50 pcs / single colour" },
  { title: "End-to-end", text: "Apparel, decoration, branding & packaging" },
  { title: "Custom production", text: "Built around your requirements" },
  { title: "Brand-ready finish", text: "Labels, tags, prints & packing" },
  { title: "One partner", text: "One workflow, product to finish" },
];

// Compact buttons on phones so both fit on one line.
const phoneBtn = "max-sm:px-4 max-sm:tracking-[0.14em]";

/**
 * Full-screen hero in the manner of westside.com: production photography,
 * softened to black-and-white ivory so the registered logo sits on it in its own
 * colours, large, with one line on what we do. The logo here is
 * the no-JS / first-paint version; once the page is interactive Header.tsx swaps
 * in a floating copy that slides from this spot into the navbar as you scroll.
 */
export default function Hero() {
  return (
    <section id="top" className="relative flex h-[100svh] min-h-[560px] flex-col overflow-hidden bg-cream text-ink">
      <img
        src="/images/hero-bg.webp"
        alt=""
        width={1920}
        height={1080}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Ivory wash: the photo stays readable as production, the logo and type stay crisp. */}
      <div aria-hidden="true" className="absolute inset-0 bg-cream/75" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_45%,rgb(247_245_240/0.7),transparent)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-cream to-transparent" />

      <Container className="relative flex flex-1 flex-col items-center justify-center pb-4 pt-[76px] text-center">
        <p className="text-[10px] font-medium uppercase tracking-[0.42em] text-muted sm:text-[11px]">
          Manufacturing · Private label · Branding
        </p>

        <img
          id="hero-logo"
          src="/images/hor-logo.webp"
          alt="House of Rivaem"
          width={1200}
          height={525}
          fetchPriority="high"
          className="hero-logo-static mt-[clamp(1rem,3svh,1.75rem)] h-auto w-[clamp(210px,min(80vw,50svh),540px)] max-sm:short:w-[clamp(190px,min(66vw,40svh),540px)]"
        />

        <h1 className="mt-[clamp(1.25rem,3.5svh,2.25rem)] font-display text-[min(clamp(2rem,3.4vw,3.1rem),6.4svh)] font-medium leading-[1.05]">
          Apparel manufacturing &amp; branding solutions.
        </h1>
        <p className="mt-3 text-[15px] text-muted sm:text-base">
          From apparel production to the final branded finish.
        </p>

        <div className="mt-[clamp(1.25rem,3.5svh,2.25rem)] flex flex-wrap justify-center gap-3">
          <a href="#contact" className={`${btnPrimary} ${phoneBtn}`}>
            Get a quote
            <Icon name="arrow" />
          </a>
          <a
            href={whatsapp("Hi House of Rivaem, I'd like to discuss a bulk order.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnSecondary} ${phoneBtn}`}
          >
            <Icon name="chat" />
            WhatsApp us
          </a>
        </div>
      </Container>

      <Container className="relative">
        <ul className="grid grid-cols-2 border-t border-ink/15 md:grid-cols-3 lg:grid-cols-5">
          {reasons.map((r, i) => (
            <li
              key={r.title}
              className={`py-3 max-sm:short:py-2 sm:py-5 lg:border-l lg:border-ink/10 lg:pl-5 lg:first:border-l-0 lg:first:pl-0 ${
                i === reasons.length - 1 ? "col-span-2 md:col-span-1" : ""
              }`}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.2em]">
                <span className="mr-2 text-ink/40">{String(i + 1).padStart(2, "0")}</span>
                {r.title}
              </p>
              <p className="mt-1 text-[13px] text-muted max-sm:short:hidden">{r.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
