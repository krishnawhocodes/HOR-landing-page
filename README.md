# House of Rivaem — Landing Page

A simple B2B landing page for **House of Rivaem**: apparel manufacturing and
branding solutions. A standalone, statically exported Next.js project.

All copy and imagery come from the client's **B2B Service** and **Product
Catalogue** PDFs. See [docs/PRODUCT.md](docs/PRODUCT.md) for the brief.

## Getting started

```bash
npm install
npm run dev          # http://localhost:3001
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server on port 3001 |
| `npm run build` | Static export into `out/` (also runs the TypeScript check) |
| `npm run preview` | Serves the built `out/` |
| `npm run typecheck` | `tsc --noEmit` |

Node 20.9+ (`.nvmrc` pins 22).

## Project structure

```
src/
  app/
    layout.tsx        fonts (DM Serif Display + Inter), metadata
    page.tsx          the five sections in order
    globals.css       theme tokens (colours, fonts)
    icon.png          favicon (round logo)
  components/
    Header.tsx        navbar + the hero logo that glides into it on scroll
    Hero.tsx          1. logo on production photos + why partner with us
    Services.tsx      2. what we do (five capabilities)
    Products.tsx      3. our collection + MOQ
    Process.tsx       4. how it works (six steps)
    Contact.tsx       5. contact details + footer
    EnquiryForm.tsx   quick enquiry, sent via WhatsApp
    ui.tsx, Icon.tsx  shared bits
  lib/site.ts         phone, email, address, WhatsApp link helper
public/
  images/             logo (original colours), hero-bg (black-and-white:
                      printing / labels / packaging), service and
                      product images, all from the PDFs. Swap hero-bg.webp for a
                      real photo of the unit when one is available.
  og.jpg              social share card
```

To change a phone number, email or address, edit `src/lib/site.ts`. Section
copy lives at the top of each section component.

## Deploying to Vercel

1. Push to GitHub and import at [vercel.com/new](https://vercel.com/new).
   If the repository root is `D:\Rivaem`, set **Root Directory** to
   `HOR landing page`.
2. Vercel detects Next.js and reads `output: 'export'`. Keep the defaults.
3. No environment variables are needed.
4. If the domain is not `houseofrivaem.com`, change `metadataBase` and
   `openGraph.url` in [src/app/layout.tsx](src/app/layout.tsx).
