/**
 * Technical flats — the line drawings a factory actually cuts from.
 *
 * There is no garment photography for this unit, and inventing it on a page
 * selling manufacturing would be a lie. A flat is the honest picture: it is
 * the document the floor works to, it needs no photoshoot, and it draws itself
 * on beautifully because it is made of strokes.
 */

export type FlatName = "tee" | "hoodie" | "kurta" | "jacket";

type Art = { d: string[] };

const ART: Record<FlatName, Art> = {
  tee: {
    d: [
      "M30 56 L54 32 L64 32 Q80 48 96 32 L106 32 L130 56 L121 74 L110 68 L111 176 L49 176 L50 68 L39 74 Z",
      "M64 32 Q80 48 96 32",
      "M39 74 L50 68",
      "M121 74 L110 68",
      "M52 168 L108 168",
      "M34 64 L44 68",
      "M126 64 L116 68",
    ],
  },
  hoodie: {
    d: [
      "M26 64 L52 38 L108 38 L134 64 L124 84 L112 77 L113 180 L47 180 L48 77 L36 84 Z",
      "M52 38 Q80 8 108 38",
      "M58 42 Q80 62 102 42",
      "M58 122 L102 122 L106 152 L54 152 Z",
      "M72 56 L72 78",
      "M88 56 L88 78",
      "M47 166 L113 166",
      "M36 84 L48 77",
      "M124 84 L112 77",
    ],
  },
  kurta: {
    d: [
      "M40 52 L58 34 L66 34 L94 34 L102 34 L120 52 L114 68 L106 63 L107 188 L53 188 L54 63 L46 68 Z",
      "M66 34 L66 46 Q80 52 94 46 L94 34",
      "M80 50 L80 116",
      "M54 158 L54 188",
      "M107 158 L107 188",
      "M46 68 L54 63",
      "M114 68 L106 63",
    ],
  },
  jacket: {
    d: [
      "M30 58 L54 34 L106 34 L130 58 L120 80 L110 73 L111 182 L49 182 L50 73 L40 80 Z",
      "M80 46 L80 182",
      "M54 34 L72 56 L80 46 L88 56 L106 34",
      "M58 120 L74 120 L74 140 L58 140 Z",
      "M86 120 L102 120 L102 140 L86 140 Z",
      "M40 80 L50 73",
      "M120 80 L110 73",
      "M49 170 L111 170",
    ],
  },
};

export default function Flat({
  name,
  className,
  style,
}: {
  name: FlatName;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      className={`flat ${className ?? ""}`}
      viewBox="0 0 160 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={style}
    >
      {ART[name].d.map((d, i) => (
        <path key={i} d={d} pathLength={1} style={{ "--p": i } as React.CSSProperties} />
      ))}
    </svg>
  );
}
