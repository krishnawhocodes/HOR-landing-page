import Icon from "./Icon";
import { Container, SectionHead, btnPrimary, screen } from "./ui";
import { site } from "@/lib/site";

// The process — B2B Service PDF, page 8.
const steps = [
  { title: "Share", text: "Your design, reference or requirement" },
  { title: "Develop", text: "Product, branding & decoration details" },
  { title: "Produce", text: "Bulk apparel manufacturing" },
  { title: "Brand", text: "Printing, embroidery, labels & tags" },
  { title: "Finish", text: "Packing & final presentation" },
  { title: "Dispatch", text: "Packed and ready for delivery" },
];

export default function Process() {
  return (
    <section id="process" className={`${screen} bg-white py-8 max-sm:tiny:py-5 sm:py-10 lg:py-12`}>
      <Container>
        <SectionHead
          eyebrow="How it works"
          title="From idea to finished product."
          intro="One partner from your first requirement to final delivery."
        />

        {/* Phones: one compact row per step. Tablet/desktop: columns with the number on top. */}
        <ol className="mt-6 grid gap-x-5 sm:mt-8 sm:grid-cols-2 sm:gap-y-6 md:grid-cols-3 lg:mt-12 lg:grid-cols-6 lg:gap-y-10">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="flex items-start gap-4 border-t border-line py-3 transition-colors duration-300 hover:border-lime sm:block sm:border-t-2 sm:py-0 sm:pt-4 lg:pt-6"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime text-xs font-semibold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-semibold sm:mt-3 lg:mt-4">{s.title}</p>
                <p className="mt-0.5 text-sm text-muted sm:mt-1">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* "Start your next collection" strip — B2B Service PDF, page 8. On phones the contact section follows directly. */}
        <div className="mt-8 hidden flex-col gap-5 rounded-2xl bg-ink p-6 text-white sm:flex sm:flex-row sm:items-center sm:justify-between sm:p-8 lg:mt-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lime">
              Start your next collection · MOQ {site.moq}
            </p>
            <p className="mt-2 font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight">
              Share your requirement. Let&rsquo;s build it.
            </p>
          </div>
          <a href="#contact" className={`${btnPrimary} shrink-0 self-start sm:self-auto`}>
            Get a quote
            <Icon name="arrow" />
          </a>
        </div>
      </Container>
    </section>
  );
}
