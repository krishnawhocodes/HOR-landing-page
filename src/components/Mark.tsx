/* A brand mark, cut at the width the page draws it and again at twice that,
   so a phone never pulls a desktop file. The width and height attributes are
   the ratio only; the stylesheet sets the size it is drawn at. */
type Props = {
  name: string;
  ext: string;
  widths: number[];
  ratio: [number, number];
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

export default function Mark({
  name,
  ext,
  widths,
  ratio,
  alt,
  sizes,
  className,
  priority,
}: Props) {
  return (
    <img
      src={`/logos/${name}-${widths[widths.length - 1]}.${ext}`}
      srcSet={widths.map((w) => `/logos/${name}-${w}.${ext} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      width={ratio[0]}
      height={ratio[1]}
      className={className}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
