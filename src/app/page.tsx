import Mark from "@/components/Mark";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import Stations from "@/components/Stations";
import Assembly from "@/components/Assembly";
import SpecBuilder from "@/components/SpecBuilder";
import Footer from "@/components/Footer";
import { BENCHES } from "@/data/benches";

const WHAT = [
  {
    k: "Product development",
    v: "An idea that exists as a drawing, a reference or a garment you already like becomes a document a floor can build from.",
  },
  {
    k: "Manufacturing",
    v: "Patterns, cutting, stitching and finishing happen here, under one roof and one set of standards rather than across four subcontractors.",
  },
  {
    k: "What leaves",
    v: "Checked, finished, packed stock — to a brand's own warehouse, or straight onto Drippr without touching another building.",
  },
];

export default function Page() {
  return (
    <>
      <Motion />
      <Nav />

      {/* One line down the left of the page: the thread in the garment, the
          production line, and the scroll position, all at once. */}
      <div className="thread" aria-hidden="true">
        <div className="thread-line" />
        <div className="thread-run" />
        <div className="thread-eye" />
        <p className="thread-where" />
      </div>

      <main id="main">
        {/* ----------------------------------------------- the opening ---- */}
        <section className="open" id="top" data-where="House of Rivaem">
          <div className="open-grid" aria-hidden="true" />
          <div className="open-light" aria-hidden="true" />

          <div className="wrap wrap--rail open-in">
            {/* The house's name, set here rather than placed as the logo
                file. The mark itself lives in the bar and in the colophon;
                putting the same image on screen twice, one above the other,
                read as a mistake. This is the same voice in our own
                lettering: a Didone hand-set the way the mark is hand-painted
                -- letters off the baseline, one in the house green, one cut
                back to outline -- with a tacked seam under it. */}
            <div className="wm" role="img" aria-label="House of Rivaem" data-reveal>
              <span className="wm-sup">House of</span>
              <span className="wm-word">
                {["R", "I", "V", "A", "E", "M"].map((ch, i) => (
                  <span
                    className="wm-l"
                    key={ch + i}
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    {ch}
                  </span>
                ))}
              </span>
            </div>

            <h1 className="display open-h1" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <span className="line" style={{ "--i": 1 } as React.CSSProperties}>
                <span>A drawing goes in.</span>
              </span>
              <span className="line" style={{ "--i": 2 } as React.CSSProperties}>
                <span>
                  A <span className="em">run</span> comes out.
                </span>
              </span>
            </h1>

            <p className="lead" data-reveal style={{ "--i": 3 } as React.CSSProperties}>
              The garment manufacturing and product development unit of Rivaem.
              Eight stations, one floor, and nothing leaves until it measures
              back to the spec it started as.
            </p>

            <div className="open-acts" data-reveal style={{ "--i": 4 } as React.CSSProperties}>
              <a className="btn btn--solid" href="#floor">
                Walk the floor
                <span className="btn-arrow" aria-hidden="true">
                  &darr;
                </span>
              </a>
              <a className="btn" href="#benches">
                Work here
              </a>
            </div>
          </div>

          <div className="wrap wrap--rail open-foot" aria-hidden="true">
            <p className="tag tag--dim">
              Lot 02 of Rivaem &nbsp;/&nbsp; Manufacturing
            </p>
            <div className="scroll-cue">
              <span className="scroll-cue-track" />
              <span className="tag tag--dim">Scroll</span>
            </div>
          </div>
        </section>

        {/* --------------------------------------------- what this is ----- */}
        <section className="sec" data-where="What this place is">
          <div className="wrap wrap--rail say-in">
            <div>
              <p className="tag" data-reveal>
                What this place is
              </p>
              <h2
                className="h2 say-h2"
                data-reveal
                style={{ "--i": 1, marginTop: "1rem" } as React.CSSProperties}
              >
                Not a middleman. The <span className="em">floor</span> itself.
              </h2>
            </div>

            <div className="say-cols">
              {WHAT.map((w, i) => (
                <div
                  className="say-cell"
                  key={w.k}
                  data-reveal
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <h3 className="h3">{w.k}</h3>
                  <p className="copy">{w.v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------- the floor --- */}
        <section className="floor" id="floor">
          <div className="wrap wrap--rail floor-head">
            <p className="tag" data-reveal>
              The floor &nbsp;/&nbsp; 01&ndash;08
            </p>
            <h2
              className="h2"
              data-reveal
              style={{ "--i": 1, marginTop: "1rem", maxWidth: "13ch" } as React.CSSProperties}
            >
              Stand still. The work comes <span className="em">past</span>.
            </h2>
            <hr className="rule" data-draw style={{ "--i": 2, marginTop: "2.5rem" } as React.CSSProperties} />
          </div>

          <Stations />
        </section>

        {/* --------------------------------------------------- the join --- */}
        <section className="asm" id="join" data-where="The join">
          <Assembly />
        </section>

        {/* -------------------------------------------------- spec it ----- */}
        <section className="sec sec--tall" id="spec" data-where="Spec it">
          <div className="wrap wrap--rail">
            <SpecBuilder />
          </div>
        </section>

        {/* ------------------------------------------------ the benches --- */}
        <section
          className="sec sec--tall sec--paper"
          id="benches"
          data-light
          data-where="The benches"
        >
          <div className="wrap wrap--rail bench-in">
            <div>
              <p className="tag" data-reveal>
                Work here
              </p>
              <h2
                className="h2"
                data-reveal
                style={{ "--i": 1, marginTop: "1rem", maxWidth: "16ch" } as React.CSSProperties}
              >
                Somebody has to be <span className="em">good</span> at this.
              </h2>
              <p
                className="lead"
                data-reveal
                style={{ "--i": 2, marginTop: "1.5rem" } as React.CSSProperties}
              >
                A unit is only as good as the people willing to stop something
                leaving. If that is how you work, these are the benches — and
                the standard they are held to is the whole point of the floor
                you just walked.
              </p>
            </div>

            <ol className="bench-list">
              {BENCHES.map((b, i) => (
                <li
                  className="bench"
                  key={b.no}
                  data-reveal
                  style={{ "--i": i, "--ry": "12px" } as React.CSSProperties}
                >
                  <p className="bench-no num">{b.no}</p>
                  <h3 className="bench-k">{b.craft}</h3>
                  <p className="bench-v">{b.line}</p>
                </li>
              ))}
            </ol>

            <div data-reveal>
              <p className="copy" style={{ marginBottom: "1.5rem" }}>
                No form and no portal. Tell us what you make, where you learned
                it, and the last thing you were proud of.
              </p>
              <a className="btn" href="mailto:make@houseofrivaem.example">
                make@<wbr />houseofrivaem.example
                <span className="btn-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------- on drippr --- */}
        <section className="sec" id="drippr" data-where="On Drippr">
          <div className="wrap wrap--rail drip-in">
            <div className="drip-say">
              <p className="tag" data-reveal>
                Already shipping
              </p>
              <h2 className="h2" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
                It is already on <span className="em">Drippr</span>.
              </h2>
              <p className="copy" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
                Drippr is the group&rsquo;s marketplace — Lot 01. Garments made
                on this floor are listed and sold there, which means the route
                from a pattern on this page to a customer&rsquo;s order runs
                entirely inside the group.
              </p>
              <div data-reveal style={{ "--i": 3 } as React.CSSProperties}>
                <a className="btn" href="https://rivaem.com" rel="noreferrer">
                  See the group
                  <span className="btn-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </a>
              </div>
            </div>

            <div className="drip-card" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
              <Mark
                name="drippr"
                ext="avif"
                widths={[124, 249]}
                ratio={[249, 249]}
                alt="Drippr"
                sizes="(max-width: 900px) 30vw, 136px"
              />
              <p className="tag tag--dim">Lot 01 &mdash; marketplace</p>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------- the close --- */}
        <section className="sec sec--tall" id="close" data-where="Start a project">
          <div className="wrap wrap--rail close-in">
            <div>
              <p className="tag" data-reveal>
                Start a project
              </p>
              <h2
                className="h2 close-h2"
                data-reveal
                style={{ "--i": 1, marginTop: "1rem" } as React.CSSProperties}
              >
                Bring us the <span className="em">drawing</span>.
              </h2>
            </div>
            <div>
              <p className="lead" data-reveal>
                Tell us what you are making and how far you have got — a
                sketch, a reference, a garment you want matched. We will tell
                you what the floor needs next and where your job would join the
                line.
              </p>
              <div data-reveal style={{ "--i": 1, marginTop: "2rem" } as React.CSSProperties}>
                <a className="btn btn--solid" href="mailto:make@houseofrivaem.example">
                  make@<wbr />houseofrivaem.example
                  <span className="btn-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
