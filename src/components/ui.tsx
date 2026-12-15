import type { ReactNode } from "react";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-lime-dark";

export const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/60 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-white";

export const btnDark =
  "inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-olive";

/** Every section is exactly one screen tall (below the 68px header), content centred. */
export const screen = "flex min-h-[calc(100svh-68px)] flex-col justify-center";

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

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-olive">
      <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-lime" />
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.01em]">
          {title}
        </h2>
      </div>
      {intro ? (
        <p className="hidden max-w-sm text-base text-muted sm:block lg:text-right">{intro}</p>
      ) : null}
    </div>
  );
}
