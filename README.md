# House of Rivaem — Landing Page

The landing page for **House of Rivaem** (HOR), the garment manufacturing and
product development unit of Rivaem — Lot 02 of the group.

A standalone, statically exported Next.js project, separate from
[rivaem.com](https://rivaem.com). Nothing here depends on the parent project at
build time; the shared brand files are copied in, not linked.

---

## The direction, and why it changed

The client's rule was one line: *the theme should follow the logo.*

The first build read that as "make every surface as loud as the mark" — sticker
borders, hard offset shadows, a black grotesque set enormous. It was shown to
the team and came back described as 1980s-funky. That was the right call. The
logo is a hand-painted scrawl, and a page that is *also* a scrawl everywhere
reads as 1990s merch, not as a unit you would trust with a production run or
want to work in.

This build reads the rule the other way round:

> **The mark is still the loudest thing on the page. It is now the only loud
> thing.**

Everything around it is quiet, exact and dark. That is precisely what makes a
scrawl read as deliberate rather than dated — it is the same move a fashion
house makes when it puts a hand-drawn mark on a very clean campaign. The
personality did not get smaller; it moved out of decoration and into **motion**.
The page earns its character from what it *does* as you move down it, not from
what it shouts while standing still.

The second brief on top of that one was that the page should make a visitor
think *I want to work there*. That is answered in two places: the craft of the
thing itself, and [The benches](#the-benches) — a section with no invented
vacancies, headcount or salary bands in it, because a maker who spots one
invented number stops believing the rest of the page.

---

## Stack

| | |
|---|---|
| Framework | Next.js 16.5 (App Router, Turbopack) |
| Output | `output: 'export'` — static HTML, no Node server |
| UI | React 19.3, TypeScript |
| Styling | Tailwind CSS v4 (`@theme` tokens) + one hand-written stylesheet |
| Fonts | `next/font/google` — Bodoni Moda, IBM Plex Mono, Inter (self-hosted at build) |
| Motion | CSS transforms driven by one rAF scroll loop. No animation library. |
| 3D | CSS `transform-style: preserve-3d`. No WebGL, no three.js. |

No CMS, no database, no API route, no analytics. The whole site is files.

---

## Getting started

```bash
npm install
npm run dev          # http://localhost:3001
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server on port 3001 (3000 is the parent project) |
| `npm run build` | Static export into `out/` — also runs the TypeScript check |
| `npm run preview` | Serves the built `out/`, which is what Vercel will serve |
| `npm run typecheck` | `tsc --noEmit` on its own |

Node 20.9+ (`.nvmrc` pins 22).

> There is no `lint` script. `next lint` was removed in Next 16 and ESLint is
> not a dependency here; `npm run build` runs the TypeScript check, which is
> the real gate.

**Check the built output, not just the dev server.** Static export is where a
client/server boundary mistake shows up — see *Three traps* below.

---

## Deploying to Vercel

1. Push to GitHub. If this folder is the repository root, nothing else is
   needed. If you push `D:\Rivaem` as one repository with both projects in it,
   set **Root Directory** to `HOR landing page` in the Vercel project settings
   — the name contains spaces, which Vercel handles, but it must be exact.
2. Import at [vercel.com/new](https://vercel.com/new).
3. Vercel detects Next.js and reads `output: 'export'` itself. Leave the build
   command and output directory at their defaults.
4. No environment variables are required.
5. Add the domain under **Settings → Domains**. If it is not
   `houseofrivaem.com`, change `metadataBase` and `openGraph.url` in
   [src/app/layout.tsx](src/app/layout.tsx) — the share card's absolute URLs
   are built from it.

Each of the two projects gets its own Vercel project. They do not share a build.

---

## Project structure

```
HOR landing page/
├─ docs/PRODUCT.md          what the client confirmed, and what must not be invented
├─ brand/source/            client originals, not served
├─ public/
│  ├─ logos/                the marks, keyed and cut at the widths drawn
│  └─ share.jpg             1200×630 Open Graph card
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx         three fonts, metadata
│  │  ├─ page.tsx           the whole page, section by section
│  │  └─ globals.css        tokens and every rule, commented
│  ├─ components/
│  │  ├─ Motion.tsx         reveals, thread progress, the bar, the hero light
│  │  ├─ Nav.tsx            the bar and the full-screen menu (focus-trapped)
│  │  ├─ Stations.tsx       the pinned floor, the belt
│  │  ├─ StationArt.tsx     eight hairline drawings, one per operation
│  │  ├─ Assembly.tsx       the 3D fold — five pieces into one garment
│  │  ├─ SpecBuilder.tsx    "Spec it" — the personalisation step
│  │  ├─ Flats.tsx          four garment flats that draw themselves on
│  │  ├─ Footer.tsx         the colophon
│  │  └─ Mark.tsx           responsive <img> for the brand marks
│  ├─ data/
│  │  ├─ stations.ts        the eight stations
│  │  └─ benches.ts         the six crafts
│  └─ lib/
│     └─ scroll.ts          one shared rAF scroll loop
```

### The page, as a walk

| | Section | What happens |
|---|---|---|
| — | **The opening** | The name in the site's own lettering, the claim, and a light on the floor that follows the pointer. |
| — | **What this place is** | Three columns. Development, manufacturing, what leaves. |
| 01–08 | **The floor** | The stage pins and the line moves through it. One station at a time, each with its own animated technical drawing, and a belt that fills. |
| — | **The join** | Five flat pattern pieces, scattered in space, folding into one garment as you scroll. |
| — | **Spec it** | The reader puts a job through the floor themselves. |
| — | **The benches** | The page turns to paper. Six crafts, and the pitch. |
| — | **On Drippr** | HOR product is already listed on the group's marketplace. |
| — | **The close** | Bring us the drawing. |

### The thread

One hairline down the left of the page, on screens ≥1100px. It is the thread in
the garment, the production line and the scroll position at once: it fills as
you descend, carries a needle's eye at the current position, and names what you
are standing in. It inverts — line, run, eye and label — when it crosses a light
band, because a white hairline and an acid-green run both vanish on paper.

### Three traps this project already hit

**A `"use client"` module's exports are not values in a server component.**
`STATIONS` originally lived in `Stations.tsx`. Imported into `page.tsx` it
arrived as a *client reference proxy*, not the array, and `STATIONS.map` threw
at build time. Data both sides read lives in `src/data/` for that reason — not
for tidiness.

**The scroll is a sweep, not an `IntersectionObserver`.** An observer only fires
when intersection *changes*. A block the reader jumps straight past — an anchor
jump, a fast wheel, a restored scroll position — can go from below the fold to
above it without ever reporting itself, and then stays hidden for the rest of
the session. [Motion.tsx](src/components/Motion.tsx) reads once per animation
frame and marks everything above the line, however it got there.

**One width, not two.** Both pinned sections — the floor and the join — switch
at **1100px**, and nothing else does. They were briefly set to 1000 and 1100,
which gave a band of tablet widths where one section pinned and the other did
not; `Assembly.tsx` and `globals.css` have to agree, so the breakpoint is
written in both and must be changed in both.

**A media query adds no specificity.** Twice in this build a rule meant to
*cancel* another one lost to it: `.js .art .dash { animation: none }` inside a
`prefers-reduced-motion` block is one class less specific than
`.js .is-on .art .dash`, so the drawings kept moving for users who had asked
them not to. The reduced-motion resets now match the selectors they override,
and the floor's unpinning relies on source order, which is commented where it
matters.

---

## Design system

### Colour

Green, white and black, as briefed. Lime is the logo's own green.

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--color-ink` | `#07070a` | the ground | — |
| `--color-ink-2/3/4` | `#0c0c11` … `#1c1c24` | raised surfaces | — |
| `--color-paper` | `#f4f4f1` | light bands; type on the ground | 17.9:1 on ink |
| `--color-lime` | `#b2d12e` | the signal: the thread, a node, one word | **11.8:1 on ink** |
| `--color-lime-ink` | `#4f5f0e` | green *type* on paper | **6.4:1 on paper** |
| `--color-smoke` | `#9a9aa2` | secondary type on ink | 7.14:1 |
| `--color-smoke-2` | `#7e7e88` | tertiary type on ink | 4.95:1 |
| `--color-dim` | `#4a4a54` | **rules and ticks only — never a word** | 2.3:1 |
| `--color-on-paper` | `#121214` | type on paper | 16.8:1 |
| `--color-on-paper-2` | `#5a5a62` | secondary type on paper | 6.9:1 |

`--color-dim` caused 30 of this build's contrast failures on its own, because
it was written for rules and then used for "inactive" belt and route labels.
Inactive text is still text. The three states are now smoke-2 → smoke → lime.

Lime is **1.61:1 on paper**: it is a ground, a line and an accent, never a word
on white. Where green has to carry text on a light band it becomes
`--color-lime-ink`.

### Type

| | Face | Job |
|---|---|---|
| `--font-display` | **Bodoni Moda** | The fashion voice. A Didone is the face of the industry this unit makes for, and it says *garments*, not light engineering, before a word is read. Its italic is the page's only expressive move — one word per headline. |
| `--font-mono` | **IBM Plex Mono** | The floor. Station numbers, dockets, specifications, measurements. Everything a real unit writes down. |
| `--font-body` | **Inter** | The reading voice, and the quiet tie to the parent company, whose site uses nothing else. |

Plex Mono is not a variable font, so each declared weight is another file
fetched. The page uses two.

The Didone also carries the house name across the opening as a masthead,
hand-set rather than placed as the logo file — see
[Brand assets](#brand-assets). The masthead and the headline are both at full
scale and they share one screen, which works only because the opening's rhythm
answers to the height of the viewport as well as its width.

Three size notes worth keeping:

- **The masthead is sized against its column, not against the headline.**
  Measured on the rendered element — not in a canvas, which misses the
  variable face's optical sizing — "RIVAEM" plus its tracking runs **4.43×**
  its font size. The column stops growing at 1128px because the wrap caps at
  82rem, so the ceiling is 15.25rem. Raise it and the M walks off the right
  margin, which it did at 16rem.
- **The opening measures height as well as width.** A 234px masthead and a
  107px headline only share one screen if something gives on a short viewport,
  so the masthead carries an `svh` term — `min(18vw, 26svh)` — and so do the
  hero's gaps and its padding. The name is what gives: 234px at 1440×900,
  208px on a 1280×800 laptop, 182px at 1440×700. The headline never moves.
  Measured, the hero lands at exactly `100svh` at 1440×900, 1280×800, 390×844
  and 320×740; at 1440×700 it runs 46px over, and only the meta row falls
  below the fold — both buttons stay above it.
- **Below 420px the display floor steps down to 1.9rem.** At the old floor,
  "A drawing goes in." broke across two lines on a 390px screen and left "in."
  stranded on the second.

### Motion

One expo-out curve, `cubic-bezier(0.16, 1, 0.3, 1)`, carries almost everything:
it leaves fast and lands slowly, which reads as weight rather than bounce.

- **Blocks** rise and fade in, staggered by `--i`.
- **Display lines** do not fade — they rise out from behind their own baseline,
  the way a printed line appears as paper feeds through.
- **Hairlines** draw across from the left.
- **Buttons** fill from the floor up, not by fading.
- **The join** is the only 3D. Scroll becomes one number, `--p` (0→1), set on
  the scene; every piece interpolates its own scatter against it in `calc()`.
  Nothing is animated in JavaScript, so it runs on the compositor and survives
  a dropped frame without tearing.

All three scroll-reading parts share **one** rAF-throttled listener
([src/lib/scroll.ts](src/lib/scroll.ts)) so they move on the same frame.

---

## Spec it

Deliberately **not** a quote builder. This unit has supplied no prices, no
minimums and no lead times, so a widget producing any of those would be
inventing the single number someone would act on.

It builds a starter tech pack instead — and *where on the floor your job joins
the line*, which is the part that earns the interaction:

| You bring | Enters at | Stations used |
|---|---|---|
| A sketch | 01 · Development | all eight |
| A tech pack | 02 · Pattern | 02–08 |
| An approved sample | 04 · Cutting | 04–08 |

---

## Accessibility and degradation

Measured in a browser on the built output at 1280, 390 and 320 — not assumed:

- **Contrast — zero text/background pairs below WCAG AA**, at every width. (A
  probe that walks `backgroundColor` up the tree cannot see a pseudo-element,
  so the selected `.chip` reads as a false failure; it is black on lime at
  11.8:1, confirmed separately.)
- **Tap targets — zero links or buttons under 44×44**, at every width, menu
  open.
- **No horizontal overflow** at 320, 390 or 1280. The only elements wider than
  their box are the pattern pieces flying in from outside the frame, which
  `.asm-stage` clips on purpose.
- **No JavaScript** — every reveal rule is scoped to `html.js`, added by
  `Motion.tsx`, and the bar carries its own dark ground when that class is
  absent (without script it never learns it is crossing the paper band, and an
  unreadable nav is a worse loss than a transparent one in the opening).
  Without script the page renders fully composed: all 8 stations
  and their drawings, all 6 benches, all 5 pattern pieces, the spec panel, 14
  SVGs and ~5,700 characters of text are in the static HTML.
- **`prefers-reduced-motion: reduce`** — verified by forcing the query to match
  and re-measuring: **zero elements animating**, the floor unpins to eight
  stacked blocks, the join unpins and shows its five pieces laid out flat, the
  belt is hidden, `scroll-behavior` goes to `auto`.
- **Keyboard** — skip link; visible focus throughout; the menu traps focus,
  closes on Escape and returns focus to the button; the spec builder is a real
  `role="radiogroup"` of `<button role="radio">` with `aria-checked`, a roving
  tabindex and arrow keys that move focus and selection together.
- **Headings** — one `h1`, `h2` per section, `h3` below.

### Measured weight

What `index.html` actually pulls, from the built output:

| | Raw | Gzip |
|---|---|---|
| JS (7 files) | 585 KB | **180 KB** |
| Fonts (5 woff2) | 122 KB | 122 KB |
| HTML | 56 KB | **12 KB** |
| CSS | 66 KB | **10 KB** |
| **Total** | 829 KB | **323 KB** |

Plus the mark: 13 KB in the bar on a phone, 20 KB for the paper-band inking.
The table above counts what `index.html` pulls from `_next/static`; the logo
files sit in `public/` and are listed here so nothing is hidden.

Vercel serves Brotli, so the real figure is lower. The JS is almost entirely
the React and Next runtime — the page's own script is one scroll loop and three
small components. If it ever has to come down, the lever is the framework, not
this code.

- **Cumulative Layout Shift: 0.** No shift recorded at any width.
- **DOM: 609 nodes.** `load` fires at ~165 ms locally.
- **The LCP element is text**, not an image: all artwork is inline SVG and all
  of it is in the HTML, so there is nothing to arrive late and push anything.

> Paint timings (FCP/LCP) are not quoted here. The same build measured anywhere
> between 208 ms and 1,248 ms in the harness used, depending only on whether
> the preview pane happened to be frontmost at load — a property of the test
> environment, not the page. Measure them with Lighthouse against the deployed
> site.

---

## Content constraints

[docs/PRODUCT.md](docs/PRODUCT.md) is the record: what the client confirmed,
what is still missing, and the feedback that reset the design direction. Read it
before changing copy.

Everything on the page is either supplied by the client or structurally true of
a garment unit. Specifically **not** invented, and not to be invented later
without the client's numbers:

- No photography of the floor, the machines, the people or the product. Every
  visual is drawn.
- No prices, minimums, lead times, capacity, headcount, certifications,
  locations or launch dates.
- No customers, testimonials, press, client logos or metrics.
- **No vacancies.** The benches section describes six crafts and what each one
  is answerable for. It does not claim how many people do them, what they are
  paid, or that any particular role is open. It invites a letter.
- Contact is `make@houseofrivaem.example` — a reserved `.example` domain, a
  placeholder by design. **Swap it before launch.** The colophon says "Address
  and direct line to follow" rather than inventing either.
- The only external link is to `rivaem.com`. The Drippr band says HOR product
  is listed there, which the client confirmed, and links to the group rather
  than to a storefront URL nobody has given.

The eight station descriptions and the six craft descriptions are the real
sequence and the real division of labour in garment manufacture. They describe
what each operation *is*, never what this unit's throughput or equipment is.

---

## Brand assets

### The mark is keyed, not placed

`brand/source/HOR logo.png` is the client's original: black lettering and lime
fill **painted on an opaque white square**. Dropped onto this page as supplied
it is a white brick — which is exactly how it shipped at first, in the bar, in
the opening and in the colophon, three white boxes on a black page.

So the file is unmixed rather than cropped. Every pixel is solved as
`c = α·ink + (1−α)·white` against both of the mark's two inks, the better fit
wins, and that gives a real alpha channel with clean antialiasing — then the
black ink is **re-inked** for the ground it will sit on:

| File | Ink | Where |
|---|---|---|
| `hor-240/480.webp` | paper strokes + lime | the dark page: the bar, the colophon |
| `hor-ink-160/320.webp` | ink strokes + lime | the bar where it crosses the paper band |

Both are stacked in the bar and only one is ever opaque; `Motion.tsx` already
knows which ground the bar is standing on, and the mark crossfades with the
links and the thread. Each file is cut only at the widths it is actually drawn
at — the ink variant is never bigger than the bar, so it is cut smaller.

If the client supplies a transparent original, replace `brand/source/` and
re-run the keying; nothing else changes.

### The opening sets the name instead

The mark is in the bar. Repeating the same image directly beneath it read as a
mistake, so the opening carries the name in the site's own lettering, set as a
masthead across the column: a Didone hand-set the way the mark is hand-painted
— letters off the baseline and off the vertical, one in the house green, one
cut back to a lime outline, with a tacked seam drawn under the word, and the
six letters dropping in one after another. It is live text in a `role="img"`
with the name as its label, so it is selectable, scales with the viewport, and
costs nothing to load.

Everything inside it is proportional: the outline is `max(1.5px, 0.018em)` and
the seam sits at `-0.055em`. Both were fixed pixel values first, and at 244px
the outline read as a hairline crack and the seam landed on top of the
headline.

### The rest

`Mark.tsx` writes the `srcset`/`sizes` pair; `width`/`height` carry the aspect
ratio only. `public/logos/hor.png` is the favicon — the client's square
artwork at 180px rather than the 1,563px original.

`public/share.jpg` is composited from the keyed mark on the page's own ground,
with the thread down the left. It matches what a visitor then sees; the first
version was the discarded sticker treatment, which would have promised a
different page.

Drippr's and Rivaem's marks are copied from the parent project. If either
changes, they change in both places.

---

## Known gaps

- **The contact address and the domain are placeholders.** `.example` is
  reserved and will not deliver mail.
- **No photography.** When floor and product photography exists, the station
  drawings and the Drippr band are where it goes; the layouts leave room.
- **No product upload / CMS.** Phase 1 is the landing page only, as agreed. The
  stations and benches are typed data in `src/data/`, which is the seam a CMS
  would attach to.
- **No Drippr storefront link.** The band links to the group until a listing
  URL is supplied.
- **One page.** There are no routes beyond `/`; every nav item is an anchor.
- **No analytics or consent banner**, because nothing is tracked. Adding
  analytics means adding a consent flow.
- **`© {year}` is read at build time**, not in the browser — it is the year of
  the last deploy.
