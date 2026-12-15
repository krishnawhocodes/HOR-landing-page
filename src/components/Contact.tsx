import EnquiryForm from "./EnquiryForm";
import Icon, { type IconName } from "./Icon";
import { Container, Eyebrow } from "./ui";
import { mailto, site, whatsapp } from "@/lib/site";

// Contact — B2B Service PDF, page 9.
const channels: {
  icon: IconName;
  label: string;
  value: React.ReactNode;
  href: string;
  external?: boolean;
}[] = [
  {
    icon: "phone",
    label: "Phone / WhatsApp",
    value: site.phoneDisplay,
    href: site.phoneHref,
  },
  {
    icon: "mail",
    label: "Email",
    value: <span className="break-all">{site.email}</span>,
    href: mailto(),
  },
  {
    icon: "instagram",
    label: "Instagram",
    value: site.instagramHandle,
    href: site.instagramUrl,
    external: true,
  },
  {
    icon: "pin",
    label: "Address",
    value: site.address.map((line) => (
      <span key={line} className="block">
        {line}
      </span>
    )),
    href: site.mapUrl,
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-cream pt-16 sm:pt-20 lg:pt-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Contact us</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.01em]">
              Let&rsquo;s build your next collection.
            </h2>
            <p className="mt-4 max-w-md text-base text-muted">
              For bulk orders, apparel sourcing and brand enquiries.
            </p>

            <ul className="mt-10 divide-y divide-line border-y border-line">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-start gap-4 py-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-colors group-hover:bg-lime">
                      <Icon name={c.icon} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                        {c.label}
                      </span>
                      <span className="mt-1 block font-medium text-ink transition-colors group-hover:text-olive">
                        {c.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:pt-2">
            <EnquiryForm />
          </div>
        </div>
      </Container>

      <footer className="mt-16 sm:mt-20 border-t border-line">
        <Container className="flex flex-col gap-4 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/images/hor-logo.webp"
              alt="House of Rivaem"
              width={480}
              height={208}
              loading="lazy"
              className="h-8 w-auto"
            />
            <span className="uppercase tracking-[0.12em]">{site.legalName}</span>
          </div>
          <div className="flex items-center gap-5">
            <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              WhatsApp
            </a>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              Instagram
            </a>
            <span>© {new Date().getFullYear()} {site.name}</span>
          </div>
        </Container>
      </footer>
    </section>
  );
}
