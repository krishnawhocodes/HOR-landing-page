/**
 * The benches.
 *
 * This is the section that has to make a good maker want to work here, so it
 * is written against a hard rule: say nothing that cannot be stood behind.
 *
 * No headcount, no number of vacancies, no salary bands, no "fast-growing
 * team", no location, no founding date. None of that has been supplied, and a
 * maker reading an invented number is a maker who stops believing the rest of
 * the page.
 *
 * What is left is the only thing that actually persuades a craftsperson
 * anyway: an accurate description of the work, and evidence that whoever wrote
 * it knows what the job is.
 */
export type Bench = {
  no: string;
  craft: string;
  line: string;
};

export const BENCHES: Bench[] = [
  {
    no: "A",
    craft: "Product development",
    line: "You take a reference, a sketch or a half-finished idea and turn it into a document somebody can cut from. The job is asking the questions nobody downstream should have to ask.",
  },
  {
    no: "B",
    craft: "Pattern cutting",
    line: "Paper decides everything. A pattern that is two millimetres generous at the armhole is a hundred garments that hang wrong, and you are the last person who can see it before it is cloth.",
  },
  {
    no: "C",
    craft: "Sampling",
    line: "The first one. You make it alone, then stand in the room while it is pulled apart, and make it again. Nothing on this floor runs until something you made is signed off.",
  },
  {
    no: "D",
    craft: "Cutting",
    line: "Marker, lay, blade. You decide how much cloth a run costs, and you are the reason every panel in it is the same panel.",
  },
  {
    no: "E",
    craft: "Machining",
    line: "Seam by seam, in construction order. The difference between a machinist and someone who owns a machine is knowing which order that is, and refusing the quicker one.",
  },
  {
    no: "F",
    craft: "Finishing and quality",
    line: "Trimmed, pressed, measured back against the spec it started as. You are the last pair of hands and the only one with the authority to stop it.",
  },
];
