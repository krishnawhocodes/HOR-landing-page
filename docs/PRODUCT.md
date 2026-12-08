# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router, Turbopack) with `output: 'export'`, React, TypeScript, Tailwind CSS v4. The page is one route and ships as static files, so it needs no server and deploys to Vercel as a plain export. It is built as its own project, not as a route of `rivaem.com`, because the client asked for a standalone landing page that can be pushed and deployed on its own.

## Users

Two audiences arrive, and the page has to serve both on the same scroll:

- **Brands and buyers** evaluating House of Rivaem as a manufacturing partner: a founder with a sketch, a brand with a tech pack, a label that needs a sample turned into a run. They are judging whether this unit is competent and worth a first conversation.
- **Makers looking for work** — pattern cutters, machinists, developers, QC. The client's explicit second goal: a visitor should come away thinking *I would want to work there*. This audience was added after the first build, in the same conversation that rejected its visual direction.

Neither audience transacts on the page. Both leave by writing to the unit.

## Product Purpose

House of Rivaem (HOR) is the manufacturing and product development unit of Rivaem — the group's second vertical, "Lot 02". It takes a drawing to a pattern, a pattern to a sample, and a sample to a production run.

The page's job is to make that capability legible and to make the floor feel like a place worth sending work to and worth working in. Success is a visitor who understands the sequence of operations the unit owns end to end, and who writes.

## Positioning

Most of the fashion supply chain is held in pieces: a studio that develops, a factory that stitches, a third party that finishes. HOR holds the whole sequence — development, patterns, sampling, cutting, machining, finishing, quality, dispatch — inside one unit, and sits inside a group that also owns the software and the retail brands downstream of it. The claim the page makes is continuity: one drawing, one floor, one run.

## Operating Context

- `rivaem.com` features HOR as Pillar 2 (Manufacturing) and links out. This page is that destination, built separately in Phase 1.
- **HOR product is already listed on Drippr**, the group's marketplace (Lot 01). Confirmed by the client. No storefront URL was supplied, so the page links to the group rather than to a listing.
- **Product and photo upload is deferred.** Phase 1 is the landing page only, agreed with the client. Typed data in `src/data/` is the seam a CMS would attach to later.
- The page is one route. Every nav item is an in-page anchor.

## Capabilities and Constraints

**The floor, in order.** Eight operations, which are the page's spine and the real sequence of garment manufacture:

1. Product development — 2. Pattern cutting — 3. Sampling — 4. Cutting — 5. Machining — 6. Finishing — 7. Quality — 8. Dispatch

**The crafts.** Six benches are described for the employment audience: product development, pattern cutting, sampling, cutting, machining, finishing and quality. Each says what the craft is answerable for. **None names a vacancy, a headcount, a salary band or a location.**

**Naming.** "House of Rivaem", shorthand "HOR". The group is Rivaem; the legal entity is Rivaem Technologies Pvt. Ltd.

**Undecided / not supplied:**

- No real domain. The page is built against `houseofrivaem.com` in metadata; contact is `make@houseofrivaem.example`, a reserved placeholder that cannot deliver mail.
- No address, no phone, no direct line. The colophon says they follow rather than inventing them.
- No Drippr storefront URL.
- No photography of the floor, the machines, the people or the product.
- No CMS.

## Brand Commitments

Binding constraints the client stated:

- **Palette: green, white and black.** Lime is the logo's own green.
- **Logo-first rule:** the site's theme should mirror the personality of the logo — a hand-painted graffiti mark.
- **Minimalistic and elegant** is the explicit quality bar, stated in the same message that rejected the first build.
- The scroll should feel like **walking through a fashion manufacturing unit** — a journey, with a personalisation step. `walkover.in` was given as the reference for how a page can explain what a company does and pitch working there at the same time.
- **3D is explicitly permitted**, as is any technique that earns its place: "show your creativity."
- **Every scroll should bring something new.**

### How the logo rule is read, and why it changed

The first build read "mirror the logo" as *make every surface as loud as the mark* — sticker borders, hard offset shadows, a black grotesque set enormous. The client showed it to colleagues, who read it as 1980s and funky. That verdict is recorded here because it is the single most load-bearing piece of feedback on the project.

The rule is now read the other way round: **the mark is still the loudest thing on the page, and it is the only loud thing.** Everything around it is quiet, exact and dark, which is what makes a hand-painted mark read as deliberate rather than dated. The personality lives in motion — a pinned factory floor, a 3D fold, a thread that tracks position — not in decoration. Any future work that puts the logo's energy back into borders, shadows or display weight is reverting a decision the client already rejected.

## Evidence on Hand

**None.** This is a pre-asset build. Future work must not fabricate any of the following:

- No photography of the floor, machines, people, product or samples. Every visual on the page is drawn.
- No prices, minimums, MOQs, lead times, capacity or throughput.
- No certifications, audits or compliance claims.
- No customers, testimonials, press, client logos, partners or case studies.
- No headcount, vacancies, salary bands or "fast-growing team" language.
- No locations, addresses, coordinates or founding dates.
- No launch dates or roadmap commitments.

The eight station descriptions and six craft descriptions describe what each operation *is* in garment manufacture. They never describe this unit's equipment, volume or staffing.

## Product Principles

1. **The mark is the only loud thing.** Everything else is quiet and exact. This is what makes the mark read as deliberate.
2. **Personality lives in motion, not decoration.** A section earns its character from what it does as the reader moves through it.
3. **The floor is the structure.** The page is organised as the sequence of operations, because that is both the honest description of the unit and the journey the client asked for.
4. **Two audiences, one scroll.** Every section has to work for a brand evaluating the unit and for a maker reading it as a place to work. Neither gets its own page.
5. **Interaction instead of claims.** The personalisation step shows where a job joins the line. It produces no price, minimum or lead time, because none was supplied, and inventing the one number a reader would act on would discredit everything else.
6. **Nothing degrades to nothing.** Every reveal is scoped to `html.js`, so the page renders fully composed without script; reduced motion stops all of it and unpins both pinned sections.

## Accessibility & Inclusion

The baseline is enforced and measured, not assumed:

- WCAG AA contrast on every text/background pair, verified at 1280, 390 and 320. Lime is 1.61:1 on paper and is therefore never a word on a light band — a darker green token carries green type there.
- Tap targets 44×44 minimum, verified at every width with the menu open.
- Visible keyboard focus throughout; the menu traps focus, closes on Escape and returns focus to its button; the personalisation step is a real radio group with arrow-key navigation.
- `prefers-reduced-motion: reduce` stops every animation, unpins both pinned sections and hides the moving belt — verified by forcing the query to match and re-measuring.
- No horizontal overflow at 320.
