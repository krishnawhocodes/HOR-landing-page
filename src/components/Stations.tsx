"use client";

import { useEffect, useRef, useState } from "react";
import StationArt from "@/components/StationArt";
import { STATIONS } from "@/data/stations";
import { onScroll, reduced, span } from "@/lib/scroll";

/**
 * The floor.
 *
 * On a wide screen the stage pins and the line moves through it: you stand
 * still and the work comes past, which is what being on a floor actually feels
 * like. The scroll distance is eight screens, so each station gets a full beat
 * rather than flicking by, and the belt pins with the stage so you always know
 * how far down the line you are.
 *
 * On a narrow screen it unrolls as eight ordinary blocks. Pinning a viewport
 * on a phone is a reliable way to make someone think the page has frozen, and
 * the stations read perfectly well stacked.
 *
 * Both paths render the same markup, so all eight stations and all eight
 * drawings are in the static HTML whichever one runs.
 */
const PINNED = "(min-width: 1100px)";

export default function Stations() {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;

    const stops = Array.from(el.querySelectorAll<HTMLElement>(".st"));

    if (reduced()) {
      stops.forEach((s) => s.classList.add("is-on"));
      return;
    }

    let wasPinned: boolean | null = null;
    let wasAt = -1;
    const live = stops.map(() => false);

    const read = () => {
      const vh = window.innerHeight;
      const isPinned = window.matchMedia(PINNED).matches;

      if (isPinned !== wasPinned) {
        wasPinned = isPinned;
        wasAt = -1;
        live.fill(false);
        setPinned(isPinned);
        stops.forEach((s) => s.classList.remove("is-on"));
      }

      if (isPinned) {
        const r = el.getBoundingClientRect();
        /* 0 when the track's top reaches the viewport top, 1 when its bottom
           reaches the viewport bottom: exactly the window in which the stage
           is stuck */
        const run = span(-r.top, 0, el.offsetHeight - vh);
        const i = Math.min(stops.length - 1, Math.floor(run * stops.length));
        if (i !== wasAt) {
          stops[wasAt]?.classList.remove("is-on");
          stops[i].classList.add("is-on");
          wasAt = i;
          setAt(i);
        }
        return;
      }

      /* stacked: a station is live while it occupies the middle band. The
         cached flags keep this from writing to eight elements every frame. */
      stops.forEach((s, j) => {
        const r = s.getBoundingClientRect();
        const on = r.top < vh * 0.78 && r.bottom > vh * 0.18;
        if (on !== live[j]) {
          live[j] = on;
          s.classList.toggle("is-on", on);
        }
      });
    };

    return onScroll(read);
  }, []);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    if (pinned) {
      const top =
        window.scrollY +
        el.getBoundingClientRect().top +
        ((i + 0.5) / STATIONS.length) * (el.offsetHeight - window.innerHeight);
      window.scrollTo({ top, behavior: "smooth" });
    } else {
      el.querySelectorAll(".st")[i]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  return (
    <div
      className="floor-track"
      ref={track}
      style={{ "--n": STATIONS.length } as React.CSSProperties}
    >
      <div className="floor-stage">
        <div className="floor-plate">
          {STATIONS.map((s) => (
            <article className="st" key={s.no} data-where={`${s.no} ${s.name}`}>
              <div className="wrap wrap--rail st-in">
                <div className="st-say">
                  <p className="st-no" style={{ "--j": 0 } as React.CSSProperties}>
                    <b className="num">{s.no}</b>
                    <span className="tag tag--dim">Station</span>
                  </p>
                  <h3 className="h2" style={{ "--j": 1 } as React.CSSProperties}>
                    {s.name}
                  </h3>
                  <p className="lead" style={{ "--j": 2 } as React.CSSProperties}>
                    {s.line}
                  </p>
                  <p className="st-out" style={{ "--j": 3 } as React.CSSProperties}>
                    <i />
                    Hands on {s.out}
                  </p>
                </div>

                <div className="st-art" style={{ "--j": 2 } as React.CSSProperties}>
                  <StationArt kind={s.kind} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="belt-wrap wrap wrap--rail">
          <ol className="belt" aria-label="Stations on the floor">
            {STATIONS.map((s, i) => (
              <li key={s.no}>
                <button
                  type="button"
                  className={`belt-tick${i < at ? " done" : ""}${i === at ? " now" : ""}`}
                  onClick={() => goTo(i)}
                  aria-current={i === at ? "step" : undefined}
                >
                  <span className="num">{s.no}</span>
                  <span className="belt-name">{s.name}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
