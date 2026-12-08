import type { StationKind } from "@/components/StationArt";

/**
 * The floor, as data.
 *
 * This lives apart from the component on purpose. `Stations.tsx` is a client
 * module, and a server component importing a plain value from one gets a
 * client reference proxy rather than the array -- so the page and the spec
 * builder both read the stations from here instead.
 */
export type Station = {
  no: string;
  name: string;
  kind: StationKind;
  line: string;
  /** what this station hands to the next one */
  out: string;
};

export const STATIONS: Station[] = [
  {
    no: "01",
    name: "Development",
    kind: "develop",
    line: "A drawing arrives. It leaves as a tech pack: every measurement, trim and seam written down, so nobody downstream has to guess.",
    out: "Tech pack",
  },
  {
    no: "02",
    name: "Pattern",
    kind: "pattern",
    line: "The spec becomes paper. Pieces, seam allowances and grain lines — the shapes the cloth is actually cut to.",
    out: "Graded pattern",
  },
  {
    no: "03",
    name: "Sampling",
    kind: "sample",
    line: "The first one gets made. Fit, drape and finish are argued about here, on one garment, instead of halfway through a run.",
    out: "Approved sample",
  },
  {
    no: "04",
    name: "Cutting",
    kind: "cut",
    line: "The marker is laid and the plies are cut together, so every panel in the run is the same panel.",
    out: "Cut bundles",
  },
  {
    no: "05",
    name: "Stitching",
    kind: "stitch",
    line: "Panels become a garment, seam by seam, in the order the construction needs rather than the order that looks quickest.",
    out: "Assembled garment",
  },
  {
    no: "06",
    name: "Finishing",
    kind: "finish",
    line: "Trimmed, pressed and tagged. The difference between made and finished is this station, and it is the one people feel.",
    out: "Finished piece",
  },
  {
    no: "07",
    name: "Quality",
    kind: "check",
    line: "Measured back against the spec it started as. What does not match the tech pack does not leave.",
    out: "Passed stock",
  },
  {
    no: "08",
    name: "Dispatch",
    kind: "dispatch",
    line: "Folded, boxed, labelled and handed over — to a brand's own warehouse, or straight onto Drippr.",
    out: "Out of the door",
  },
];
