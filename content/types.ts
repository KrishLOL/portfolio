export type Image = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "figure"; image: Image; caption: string }
  | { type: "tssiDiagram" }
  | { type: "tssiSim" };

export type Section = {
  heading: string;
  blocks: Block[];
};

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  /** Short context line shown above the title, e.g. the team or course. */
  context: string;
  role: string;
  date: string;
  status?: "In progress" | "Live" | "Rev 0 done";
  summary: string;
  /** Two or three concrete specs for the card. */
  specs: string[];
  thumbnail?: Image;
  /** Lower number shows first. */
  order: number;
  featured: boolean;
  /** Projects without sections get a card only, no subpage. */
  sections?: Section[];
  facts?: { label: string; value: string }[];
  links?: Link[];
};
