/**
 * One drawing per station.
 *
 * These are the only pictures on the site, so they carry a lot: they have to
 * say "this is a real operation" without photography and without becoming
 * clip-art. They are drawn the way a unit actually draws -- hairlines,
 * dimension arrows, notches, grain lines, seam allowance -- and each one
 * animates the single thing that station does, and nothing else.
 *
 * Every `trace` path carries pathLength={1}, so one dasharray value draws any
 * path regardless of its real length. Every animation is scoped to .is-on, so
 * a station that is not on screen costs nothing.
 */
export type StationKind =
  | "develop"
  | "pattern"
  | "sample"
  | "cut"
  | "stitch"
  | "finish"
  | "check"
  | "dispatch";

const box = { viewBox: "0 0 200 150", className: "art", role: "presentation" };

export default function StationArt({ kind }: { kind: StationKind }) {
  switch (kind) {
    /* ---------- 01 the drawing becomes a specification ---------- */
    case "develop":
      return (
        <svg {...box}>
          <rect className="ln" x="16" y="12" width="124" height="126" />
          {/* the flat being specified */}
          <path
            className="ln"
            d="M58 44 L70 36 L86 36 Q90 43 96 36 L112 36 L124 44 L118 58 L110 54 L110 104 L72 104 L72 54 L64 58 Z"
          />
          {/* dimension lines, drawn on arrival */}
          <g className="hot trace" style={{ "--p": 0 } as React.CSSProperties}>
            <path d="M44 36 L44 104" pathLength={1} fill="none" />
          </g>
          <path className="hot" d="M41 36 L47 36 M41 104 L47 104" />
          <g className="hot trace" style={{ "--p": 1 } as React.CSSProperties}>
            <path d="M58 118 L124 118" pathLength={1} fill="none" />
          </g>
          <path className="hot" d="M58 115 L58 121 M124 115 L124 121" />
          {/* callouts */}
          <circle className="dot" cx="96" cy="36" r="2" />
          <circle className="dot" cx="110" cy="76" r="2" />
          {/* the nib working down the sheet */}
          <g className="sweep" style={{ "--sweep": "0px" } as React.CSSProperties}>
            <path className="hot bob" d="M132 24 L138 30 L134 34 L128 28 Z" />
          </g>
          {/* the spec rows it is filling in */}
          <g className="ln">
            <path d="M152 30 L192 30" />
            <path d="M152 44 L192 44" />
            <path d="M152 58 L178 58" />
            <path d="M152 72 L192 72" />
            <path d="M152 86 L170 86" />
          </g>
          <path className="hot pulse" d="M152 100 L186 100" />
          <text className="txt" x="152" y="124">
            TECH PACK
          </text>
        </svg>
      );

    /* ---------- 02 the specification becomes paper ---------- */
    case "pattern":
      return (
        <svg {...box}>
          <rect className="ln" x="10" y="14" width="180" height="122" />
          {/* front piece */}
          <path
            className="fill-dim"
            d="M26 38 L40 30 L62 30 L76 38 L72 56 L64 52 L64 118 L38 118 L38 52 L30 56 Z"
          />
          <path
            className="ln"
            d="M26 38 L40 30 L62 30 L76 38 L72 56 L64 52 L64 118 L38 118 L38 52 L30 56 Z"
          />
          {/* seam allowance, offset outside the cut line */}
          <path
            className="hot dash"
            d="M21 37 L39 25 L63 25 L81 37 L75 60 L69 56 L69 123 L33 123 L33 56 L27 60 Z"
          />
          {/* grain line */}
          <path className="hot" d="M51 44 L51 110 M48 47 L51 42 L54 47 M48 107 L51 112 L54 107" />
          {/* notches */}
          <path className="ln" d="M38 80 L34 80 M64 80 L68 80 M51 118 L51 114" />

          {/* back piece */}
          <path
            className="ln"
            d="M96 38 L110 30 L132 30 L146 38 L142 52 L134 48 L134 118 L108 118 L108 48 L100 52 Z"
          />
          <path className="hot" d="M121 44 L121 110 M118 47 L121 42 L124 47" />

          {/* sleeve */}
          <path
            className="ln"
            d="M158 34 Q168 24 178 34 L184 92 L152 92 Z"
          />
          <path className="ln" d="M168 28 L168 34" />
          <text className="txt" x="152" y="108">
            SLEEVE ×2
          </text>
        </svg>
      );

    /* ---------- 03 the first one gets made ---------- */
    case "sample":
      return (
        <svg {...box}>
          {/* the stand */}
          <path className="ln" d="M100 134 L100 112 M78 134 L122 134" />
          {/* the garment on it */}
          <path
            className="fill-dim"
            d="M70 46 L84 34 Q100 44 116 34 L130 46 L124 64 L116 58 L116 112 L84 112 L84 58 L76 64 Z"
          />
          <path
            className="ln"
            d="M70 46 L84 34 Q100 44 116 34 L130 46 L124 64 L116 58 L116 112 L84 112 L84 58 L76 64 Z"
          />
          {/* the tape, laid over it */}
          <path className="hot dash" d="M62 76 Q100 92 138 76" />
          <text className="txt" x="86" y="100">
            FIT 1
          </text>
          {/* pins going in */}
          <g className="pulse">
            <circle className="dot" cx="88" cy="66" r="1.8" />
            <circle className="dot" cx="112" cy="70" r="1.8" />
            <circle className="dot" cx="100" cy="104" r="1.8" />
          </g>
          {/* the note pinned beside it */}
          <rect className="ln" x="148" y="34" width="40" height="52" />
          <g className="ln">
            <path d="M154 46 L182 46" />
            <path d="M154 56 L182 56" />
            <path d="M154 66 L172 66" />
          </g>
          <path className="hot trace" d="M154 76 L160 82 L172 68" pathLength={1} fill="none" />
        </svg>
      );

    /* ---------- 04 the plies are cut together ---------- */
    case "cut":
      return (
        <svg {...box}>
          {/* the table */}
          <path className="ln" d="M14 120 L186 120" />
          {/* the plies, stacked */}
          <g className="ln">
            <path d="M28 114 L172 114" />
            <path d="M28 108 L172 108" />
            <path d="M28 102 L172 102" />
            <path d="M28 96 L172 96" />
          </g>
          <rect className="fill-dim" x="28" y="52" width="144" height="44" />
          <rect className="ln" x="28" y="52" width="144" height="44" />
          {/* the marker laid on top */}
          <path
            className="hot dash"
            d="M40 90 L52 60 L74 60 L86 90 Z M98 90 L108 60 L130 60 L140 90 Z M150 90 L156 66 L166 66 L166 90 Z"
          />
          {/* the blade, running the length of the table */}
          <g className="sweep" style={{ "--sweep": "118px" } as React.CSSProperties}>
            <path className="hot" d="M34 28 L34 98" />
            <path className="hot" d="M28 28 L40 28 L34 40 Z" />
          </g>
          <text className="txt" x="28" y="138">
            MARKER · ALL PLIES
          </text>
        </svg>
      );

    /* ---------- 05 panels become a garment ---------- */
    case "stitch":
      return (
        <svg {...box}>
          {/* the spool, turning */}
          <g className="turn" style={{ "--o": "40px 32px" } as React.CSSProperties}>
            <circle className="ln" cx="40" cy="32" r="16" />
            <path className="ln" d="M40 16 L40 48 M24 32 L56 32 M29 21 L51 43 M51 21 L29 43" />
          </g>
          {/* the thread run to the needle */}
          <path className="hot" d="M56 32 Q90 34 112 48" />
          {/* the needle bar */}
          <g className="bob">
            <path className="ln" d="M112 26 L112 56" />
            <rect className="ln" x="106" y="18" width="12" height="10" />
            <path className="hot" d="M112 56 L112 68" />
          </g>
          {/* the bed */}
          <path className="ln" d="M70 86 L180 86 L180 94 L70 94 Z" />
          {/* the cloth going under it, with the seam already laid */}
          <path className="fill-dim" d="M64 68 L150 68 L150 86 L64 86 Z" />
          <path className="ln" d="M64 68 L150 68 L150 86 L64 86 Z" />
          <path className="hot dash" d="M64 77 L150 77" />
          <text className="txt" x="70" y="112">
            SEAM 04 OF 11
          </text>
        </svg>
      );

    /* ---------- 06 trimmed, pressed, tagged ---------- */
    case "finish":
      return (
        <svg {...box}>
          {/* the board */}
          <path className="ln" d="M16 104 Q100 94 184 104 L184 112 Q100 102 16 112 Z" />
          {/* steam */}
          <g className="pulse">
            <path className="hot" d="M74 54 Q78 46 74 38" />
            <path className="hot" d="M88 50 Q92 40 88 30" />
            <path className="hot" d="M102 54 Q106 46 102 38" />
          </g>
          {/* the iron, gliding */}
          <g className="sweep" style={{ "--sweep": "64px" } as React.CSSProperties}>
            <path className="fill-dim" d="M58 70 L104 70 L112 92 L50 92 Z" />
            <path className="ln" d="M58 70 L104 70 L112 92 L50 92 Z" />
            <path className="ln" d="M68 70 Q81 56 94 70" />
          </g>
          {/* the finished stack */}
          <g className="ln">
            <path d="M140 72 L184 72 L184 80 L140 80 Z" />
            <path d="M140 82 L184 82 L184 90 L140 90 Z" />
          </g>
          {/* the tag */}
          <path className="hot" d="M152 44 L170 44 L170 62 L161 68 L152 62 Z" />
          <circle className="dot" cx="161" cy="50" r="1.8" />
          <text className="txt" x="16" y="134">
            PRESSED · TAGGED
          </text>
        </svg>
      );

    /* ---------- 07 measured back against the spec ---------- */
    case "check":
      return (
        <svg {...box}>
          {/* the garment under inspection */}
          <path
            className="fill-dim"
            d="M58 42 L72 32 Q86 42 100 32 L114 42 L108 58 L100 54 L100 108 L72 108 L72 54 L64 58 Z"
          />
          <path
            className="ln"
            d="M58 42 L72 32 Q86 42 100 32 L114 42 L108 58 L100 54 L100 108 L72 108 L72 54 L64 58 Z"
          />
          {/* the points being measured, one at a time */}
          <g className="hot">
            <path d="M44 54 L56 54 M44 51 L44 57 M56 51 L56 57" />
            <path d="M44 80 L70 80 M44 77 L44 83 M70 77 L70 83" />
            <path d="M72 118 L100 118 M72 115 L72 121 M100 115 L100 121" />
          </g>
          {/* the sheet it is checked against */}
          <rect className="ln" x="132" y="28" width="56" height="86" />
          <g className="ln">
            <path d="M140 44 L180 44" />
            <path d="M140 58 L180 58" />
            <path d="M140 72 L180 72" />
            <path d="M140 86 L166 86" />
          </g>
          <g className="hot trace">
            <path d="M140 38 L144 42 L152 32" pathLength={1} fill="none" style={{ "--p": 0 } as React.CSSProperties} />
            <path d="M140 52 L144 56 L152 46" pathLength={1} fill="none" style={{ "--p": 1 } as React.CSSProperties} />
            <path d="M140 66 L144 70 L152 60" pathLength={1} fill="none" style={{ "--p": 2 } as React.CSSProperties} />
          </g>
          <text className="txt" x="132" y="130">
            TO SPEC
          </text>
        </svg>
      );

    /* ---------- 08 out of the door ---------- */
    case "dispatch":
    default:
      return (
        <svg {...box}>
          {/* the belt */}
          <path className="ln" d="M8 118 L192 118" />
          <path className="hot dash" d="M8 124 L192 124" />
          <g className="ln">
            <circle cx="30" cy="131" r="5" />
            <circle cx="100" cy="131" r="5" />
            <circle cx="170" cy="131" r="5" />
          </g>
          {/* cartons, one still coming down */}
          <g className="rise">
            <path className="fill-dim" d="M42 36 L86 36 L86 72 L42 72 Z" />
            <path className="ln" d="M42 36 L86 36 L86 72 L42 72 Z" />
            <path className="hot" d="M64 36 L64 72" />
          </g>
          <path className="fill-dim" d="M36 82 L92 82 L92 118 L36 118 Z" />
          <path className="ln" d="M36 82 L92 82 L92 118 L36 118 Z" />
          <path className="hot" d="M64 82 L64 118" />
          {/* the labelled one, going */}
          <path className="fill-dim" d="M112 76 L172 76 L172 118 L112 118 Z" />
          <path className="ln" d="M112 76 L172 76 L172 118 L112 118 Z" />
          <rect className="hot" x="124" y="86" width="36" height="22" />
          <g className="ln">
            <path d="M128 92 L156 92" />
            <path d="M128 98 L156 98" />
            <path d="M128 103 L146 103" />
          </g>
          <text className="txt" x="112" y="68">
            TO DRIPPR
          </text>
        </svg>
      );
  }
}
