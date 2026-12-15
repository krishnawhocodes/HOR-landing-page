import { Container, btnPrimary } from "./ui";

const links = [
  { href: "#services", label: "What we do" },
  { href: "#products", label: "Products" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/90 backdrop-blur-md">
      <Container className="flex h-[68px] items-center justify-between gap-6">
        <a href="#top" aria-label="House of Rivaem, back to top" className="shrink-0">
          <img
            src="/images/hor-logo.webp"
            alt="House of Rivaem"
            width={480}
            height={208}
            className="h-10 w-auto"
          />
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-muted">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#contact" className={`${btnPrimary} px-5 py-2.5`}>
          Get a quote
        </a>
      </Container>
    </header>
  );
}
