import EnquiryForm from "./EnquiryForm";
import Icon, { type IconName } from "./Icon";
import { Container, Eyebrow, btnPrimary, btnSecondary, screen } from "./ui";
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
    <section id="contact" className={`${screen} bg-cream`}>
      <Container className="flex flex-1 flex-col justify-center py-8 max-sm:short:py-5 lg:py-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Contact us</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.01em]">
              Let&rsquo;s build your next collection.
            </h2>
            <p className="mt-3 max-w-md text-base text-muted">
              For bulk orders, apparel sourcing and brand enquiries.
            </p>

            {/* Phones get direct buttons instead of the form. */}
            <div className="mt-6 max-sm:tiny:mt-4 flex gap-3 sm:hidden">
              <a
                href={whatsapp("Hi House of Rivaem, I'd like a quote.")}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnPrimary} flex-1`}
              >
                <Icon name="chat" />
                WhatsApp
              </a>
              <a href={site.phoneHref} className={`${btnSecondary} flex-1 whitespace-nowrap px-3 text-[13px]`}>
                <Icon name="phone" />
                {site.phoneDisplay.replace("+91 ", "")}
              </a>
            </div>

            <ul className="mt-6 max-sm:short:mt-4 grid gap-x-6 sm:grid-cols-2 lg:mt-8">
              {channels.map((c) => (
                // On phones the number is already on the Call button above.
                <li key={c.label} className={`border-t border-line ${c.icon === "phone" ? "max-sm:hidden" : ""}`}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-start gap-3 py-3 max-sm:tiny:py-2 sm:py-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-colors group-hover:bg-lime">
                      <Icon name={c.icon} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                        {c.label}
                      </span>
                      <span className="mt-0.5 block text-sm font-medium text-ink transition-colors group-hover:text-olive">
                        {c.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden sm:block">
            <EnquiryForm />
          </div>
        </div>
      </Container>

      <footer className="border-t border-line">
        <Container className="flex flex-col gap-2 py-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/images/hor-logo.webp"
              alt="House of Rivaem"
              width={480}
              height={208}
              loading="lazy"
              className="h-7 w-auto"
            />
            <span className="uppercase tracking-[0.1em]">{site.legalName}</span>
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
