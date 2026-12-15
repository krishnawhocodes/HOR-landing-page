import { Container, SectionHead } from "./ui";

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
    <section id="process" className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHead
          eyebrow="How it works"
          title="From idea to finished product."
          intro="One partner from your first requirement to final delivery."
        />

        <ol className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="border-t-2 border-line pt-6 transition-colors duration-300 hover:border-lime"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-lime text-xs font-semibold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-4 font-semibold">{s.title}</p>
              <p className="mt-1 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
