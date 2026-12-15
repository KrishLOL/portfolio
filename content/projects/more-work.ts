import type { Project } from "../types";

export const scoreboard: Project = {
  slug: "scoreboard",
  title: "Scoreboard",
  context: "Team project",
  role: "Co-founder, lead developer",
  date: "2026 to now",
  status: "In progress",
  summary:
    "One leaderboard for daily web games like Krillion, Fermi and Kabloom, so friends can compare scores and answers.",
  specs: ["Results sync through a dummy account each player adds as a friend on every game"],
  order: 10,
  featured: false,
};

export const stainedGlass: Project = {
  slug: "stained-glass",
  title: "3D-printed stained glass",
  context: "ES 1050 fall project",
  role: "Team of 5",
  date: "Oct to Nov 2025",
  summary:
    "A Toronto skyline panel, printed in PETG on a Prusa MK4 at 0.1 mm layers, with a survey and spectrometer validation plan.",
  specs: ["Spectrometer test for light-transfer reduction"],
  thumbnail: {
    src: "/images/stained-glass/slicer.webp",
    alt: "PrusaSlicer view of a red Toronto skyline panel on a Prusa MK4 print bed",
    width: 1000,
    height: 760,
  },
  order: 11,
  featured: false,
};

export const thisSite: Project = {
  slug: "this-site",
  title: "This site",
  context: "Personal project",
  role: "Solo",
  date: "Dec 2026",
  summary: "Next.js, statically exported, dark only, no trackers.",
  specs: ["Content lives in typed files, one per project"],
  order: 12,
  featured: false,
  facts: [
    { label: "Stack", value: "Next.js App Router, TypeScript, Tailwind CSS v4" },
    { label: "Type", value: "Schibsted Grotesk, IBM Plex Mono" },
    { label: "Accent", value: "#C98A5B, copper" },
    { label: "Hosting", value: "Vercel, static export" },
  ],
  sections: [
    {
      heading: "How I built it",
      blocks: [
        {
          type: "p",
          text: "One page with anchor links, plus a page per project. Every project is a typed object in content/projects, so adding one means writing a file, not touching components.",
        },
        {
          type: "list",
          items: [
            "The home page is a clickable circuit board. Every part routes to a section of the site.",
            "The lab runs a behaviour model of the TSSI/RTML logic, a Schmitt trigger demo and an RC blink tuner, all in the browser.",
            "Section labels borrow PCB reference designators (U1, J1, R1).",
            "One accent colour, copper. Schibsted Grotesk for text, IBM Plex Mono for labels and specs.",
            "Every animation switches off when a visitor's system asks for reduced motion.",
            "No analytics, no cookies, no theme toggle.",
          ],
        },
        {
          type: "p",
          text: "Everything on it comes from my real files: the Altium schematic, the requirements matrix, the Purpleprint repo and my ES 1050 submissions.",
        },
      ],
    },
  ],
};
