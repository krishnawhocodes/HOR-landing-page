import Icon from "./Icon";
import { Container, btnPrimary } from "./ui";
import { whatsapp } from "@/lib/site";

// "Why brands partner with us" — B2B Service PDF, page 2.
const reasons = [
  { title: "Low MOQ", text: "50 pcs / single colour" },
  { title: "End-to-end", text: "Apparel, decoration, branding & packaging" },
  { title: "Custom production", text: "Built around your requirements" },
  { title: "Brand-ready finish", text: "Labels, tags, prints & packing" },
  { title: "One partner", text: "One workflow, product to finish" },
];

/**
 * Full-screen hero in the manner of the PDF cover: the logo on a white disc over
 * production photography. The disc and logo here are the no-JS / first-paint
 * version; once the page is interactive, Header.tsx takes over with a floating
 * copy that glides from this spot into the navbar as you scroll.
 */
export default function Hero() {
  return (
    <section id="top" className="relative flex h-[100svh] min-h-[560px] flex-col overflow-hidden bg-ink text-white">
      <img
        src="/images/hero-bg.webp"
        alt=""
        width={1920}
        height={1080}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/60" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/85 to-transparent" />

      <Container className="relative flex flex-1 flex-col items-center justify-center pb-4 pt-[80px] text-center sm:pb-6 sm:pt-[84px]">
        <div
          id="hero-logo-wrap"
          className="hero-logo-static grid aspect-square w-[clamp(150px,min(33svh,52vw),330px)] place-items-center max-sm:short:w-[clamp(130px,min(26svh,46vw),330px)] rounded-full bg-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]"
        >
          <img
            id="hero-logo"
            src="/images/hor-logo.webp"
            alt="House of Rivaem"
            width={480}
            height={208}
            className="w-[78%]"
          />
        </div>

        <h1 className="mt-[clamp(1.25rem,3.5svh,2.25rem)] font-display text-[min(clamp(2.1rem,3.7vw,3.5rem),7svh)] leading-[1.05] tracking-[-0.01em]">
          Apparel manufacturing &amp; branding solutions.
        </h1>
        <p className="mt-3 max-w-xl text-base text-white/80 sm:text-lg">
          From production to the final branded finish.{" "}
          <span className="max-sm:short:hidden">
            One partner for fashion brands, startups and retailers.
          </span>
        </p>

        <div className="mt-[clamp(1.25rem,3svh,2rem)] flex flex-wrap justify-center gap-3">
          <a href="#contact" className={btnPrimary}>
            Get a quote
            <Icon name="arrow" />
          </a>
          <a
            href={whatsapp("Hi House of Rivaem, I'd like to discuss a bulk order.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            <Icon name="chat" />
            WhatsApp us
          </a>
        </div>
      </Container>

      <Container className="relative">
        <ul className="grid grid-cols-2 gap-x-4 border-t border-white/15 md:grid-cols-3 lg:grid-cols-5">
          {reasons.map((r, i) => (
            <li
              key={r.title}
              className={`py-3 max-sm:short:py-2 sm:py-5 ${i === reasons.length - 1 ? "col-span-2 md:col-span-1" : ""}`}
            >
              <p className="text-sm font-semibold sm:text-base">
                <span className="mr-2 text-xs text-lime">{String(i + 1).padStart(2, "0")}</span>
                {r.title}
              </p>
              <p className="mt-0.5 text-xs text-white/65 max-sm:short:hidden sm:mt-1 sm:text-sm">{r.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
