import Icon from "./Icon";
import { Container, Eyebrow, SectionHead, btnLight, screen } from "./ui";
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
          index="03"
          eyebrow="How it works"
          title="From idea to finished product."
          intro="One partner from your first requirement to final delivery."
        />

        {/* Phones: one compact row per step. Tablet/desktop: columns with the number on top. */}
        <ol className="mt-7 grid gap-x-6 sm:mt-9 sm:grid-cols-2 sm:gap-y-8 md:grid-cols-3 lg:mt-12 lg:grid-cols-6 lg:gap-y-10">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="group flex items-baseline gap-5 border-t border-line py-3 max-sm:tiny:py-2 transition-colors duration-300 hover:border-ink sm:block sm:py-0 sm:pt-5"
            >
              <span className="w-9 shrink-0 font-display text-[1.75rem] font-medium leading-none text-ink/25 transition-colors duration-300 group-hover:text-ink sm:text-[2.6rem]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.2em] sm:mt-4">{s.title}</p>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* "Start your next collection" strip — B2B Service PDF, page 8. On phones the contact section follows directly. */}
        <div className="mt-9 hidden flex-col gap-5 bg-ink p-6 text-white sm:flex sm:flex-row sm:items-center sm:justify-between sm:p-8 lg:mt-14">
          <div>
            <Eyebrow light>Start your next collection · MOQ {site.moq}</Eyebrow>
            <p className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium leading-tight">
              Share your requirement. Let&rsquo;s build it.
            </p>
          </div>
          <a href="#contact" className={`${btnLight} shrink-0 self-start sm:self-auto`}>
            Get a quote
            <Icon name="arrow" />
          </a>
        </div>
      </Container>
    </section>
  );
}
