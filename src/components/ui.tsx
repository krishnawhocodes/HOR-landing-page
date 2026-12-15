import type { ReactNode } from "react";

// Buttons: square, small spaced capitals, black and white only. Each one inverts on hover.
const btn =
  "inline-flex items-center justify-center gap-3 border px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300";

/** Solid black, on light grounds. */
export const btnPrimary = `${btn} border-ink bg-ink text-white hover:bg-transparent hover:text-ink`;

/** Outline, on light grounds. */
export const btnSecondary = `${btn} border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-white`;

/** Solid white, on the black panels. */
export const btnLight = `${btn} border-white bg-white text-ink hover:bg-transparent hover:text-white`;

/** Every section is exactly one screen tall (below the 68px header), content centred. */
export const screen = "flex min-h-[calc(100svh-68px)] flex-col justify-center";

/** Section heading size, shared so every section reads the same. */
export const h2 =
  "font-display text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1] tracking-[-0.01em]";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

/** "01 —— WHAT WE DO": small numbered label above each heading. */
export function Eyebrow({
  index,
  children,
  light = false,
}: {
  index?: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] ${
        light ? "text-white/70" : "text-muted"
      }`}
    >
      {index ? <span className={light ? "text-white" : "text-ink"}>{index}</span> : null}
      <span aria-hidden="true" className={`h-px w-8 ${light ? "bg-white/50" : "bg-ink/30"}`} />
      {children}
    </p>
  );
}

export function SectionHead({
  index,
  eyebrow,
  title,
  intro,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 className={`mt-4 ${h2}`}>{title}</h2>
      </div>
      {intro ? (
        <p className="hidden max-w-sm text-[15px] leading-relaxed text-muted sm:block lg:text-right">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
