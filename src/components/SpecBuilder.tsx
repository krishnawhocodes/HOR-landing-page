"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Flat, { type FlatName } from "@/components/Flats";
import { STATIONS } from "@/data/stations";

/**
 * Spec it.
 *
 * The one thing on the page the reader operates, and it is deliberately not a
 * quote builder. This unit has given no prices, no minimums and no lead times,
 * so a widget producing any of those would be inventing the single number
 * someone would act on.
 *
 * What it builds instead is true and actually useful: the starter tech pack --
 * what you are making, what it is cut from, and where on the floor your job
 * joins the line. That last part is what earns the interaction. Someone
 * arriving with a sketch and someone arriving with an approved sample are
 * buying different amounts of this factory, and the route shows them which.
 */

const PRODUCTS: { k: FlatName; label: string; code: string }[] = [
  { k: "tee", label: "Tee", code: "TEE" },
  { k: "hoodie", label: "Hoodie", code: "HOD" },
  { k: "kurta", label: "Kurta", code: "KRT" },
  { k: "jacket", label: "Jacket", code: "JKT" },
];

const CLOTHS = [
  { label: "Jersey", code: "JRS" },
  { label: "Fleece", code: "FLC" },
  { label: "Twill", code: "TWL" },
  { label: "Woven cotton", code: "CTN" },
];

/** where the job joins, and therefore how much of the floor it uses */
const ENTRIES = [
  { label: "A sketch", code: "SK", from: 0 },
  { label: "A tech pack", code: "TP", from: 1 },
  { label: "An approved sample", code: "AS", from: 3 },
];

export default function SpecBuilder() {
  const [p, setP] = useState(0);
  const [c, setC] = useState(0);
  const [e, setE] = useState(0);

  const docket = useMemo(
    () => `HOR-${PRODUCTS[p].code}-${CLOTHS[c].code}-${ENTRIES[e].code}`,
    [p, c, e],
  );
  const from = ENTRIES[e].from;

  return (
    <div className="spec-in">
      <div className="spec-say">
        <p className="tag" data-reveal>
          Build a starter pack
        </p>
        <h2 className="h2" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          Put a job <span className="em">through</span> the floor.
        </h2>
        <p className="copy" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
          Three questions, and you get the shape of a tech pack plus the point
          on the line where your job would join. No prices and no promises here
          — those come from a conversation, not a widget.
        </p>

        <div className="spec-asks" data-reveal style={{ "--i": 3 } as React.CSSProperties}>
          <Choice
            legend="What are we making?"
            options={PRODUCTS.map((x) => x.label)}
            at={p}
            set={setP}
          />
          <Choice
            legend="Cut from what?"
            options={CLOTHS.map((x) => x.label)}
            at={c}
            set={setC}
          />
          <Choice
            legend="What have you got so far?"
            options={ENTRIES.map((x) => x.label)}
            at={e}
            set={setE}
          />
        </div>
      </div>

      <div className="pack" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
        <div className="pack-head">
          <p className="tag tag--dim">Starter tech pack</p>
          <p className="tag">{docket}</p>
        </div>

        {/* the key remounts the drawing, so it redraws itself on every change */}
        <div className="pack-flat" key={PRODUCTS[p].k}>
          <Flat name={PRODUCTS[p].k} />
        </div>

        <dl className="pack-rows">
          <div className="pack-row">
            <dt>Product</dt>
            <dd>{PRODUCTS[p].label}</dd>
          </div>
          <div className="pack-row">
            <dt>Cloth</dt>
            <dd>{CLOTHS[c].label}</dd>
          </div>
          <div className="pack-row">
            <dt>You bring</dt>
            <dd>{ENTRIES[e].label}</dd>
          </div>
          <div className="pack-row">
            <dt>Enters at</dt>
            <dd>
              {STATIONS[from].no} · {STATIONS[from].name}
            </dd>
          </div>
        </dl>

        <div>
          <p className="tag tag--dim" id="route-k">
            Route through the floor
          </p>
          <ol className="route" aria-labelledby="route-k">
            {STATIONS.map((s, i) => (
              <li
                className={`route-stop${i >= from ? " lit" : ""}`}
                key={s.no}
                aria-label={`${s.name}, ${i >= from ? "used" : "skipped"}`}
              >
                <b className="num" aria-hidden="true">
                  {i >= from ? s.no : "—"}
                </b>
                <span aria-hidden="true">{s.name}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function Choice({
  legend,
  options,
  at,
  set,
}: {
  legend: string;
  options: string[];
  at: number;
  set: (i: number) => void;
}) {
  const group = useRef<HTMLDivElement>(null);
  const fromKey = useRef(false);

  /* A roving tabindex has to carry focus with it: arrowing to an option must
     move focus there as well as check it, or the next arrow press comes from
     the wrong button and a screen reader never announces the change.

     It happens here rather than in the key handler because the handler runs
     before React commits, and moving focus there races the re-render that
     sets the new tabindex. After commit the DOM has settled. The flag keeps a
     mouse click from yanking focus back into the group. */
  useEffect(() => {
    if (!fromKey.current) return;
    fromKey.current = false;
    (group.current?.children[at] as HTMLElement | undefined)?.focus();
  }, [at]);

  return (
    <fieldset className="choice">
      <legend className="tag choice-legend">{legend}</legend>
      <div
        className="choice-opts"
        role="radiogroup"
        aria-label={legend}
        ref={group}
      >
        {options.map((o, i) => (
          <button
            type="button"
            key={o}
            role="radio"
            aria-checked={i === at}
            className="chip"
            tabIndex={i === at ? 0 : -1}
            onClick={() => set(i)}
            onKeyDown={(ev) => {
              const step =
                ev.key === "ArrowRight" || ev.key === "ArrowDown"
                  ? 1
                  : ev.key === "ArrowLeft" || ev.key === "ArrowUp"
                    ? -1
                    : 0;
              if (!step) return;
              ev.preventDefault();
              fromKey.current = true;
              set((at + step + options.length) % options.length);
            }}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
