// Everything personal that isn't a project lives here.
// Values marked TODO still need confirming before launch.

export const site = {
  name: "Srikrishna Venugopal",
  shortName: "Krish",
  // TODO: set NEXT_PUBLIC_SITE_URL in Vercel once the domain is bought.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://srikrishnavenugopal.com",
  status: "Seeking Summer 2027 co-op",
  program: "Electrical Engineering, AISE option",
  school: "Western University",
  year: "2nd year · Class of 2031",
  description:
    "I design circuits that have to work every time. Right now that's a logic-gate safety-light board for Western Formula Racing's electric car.",
  tagline: "Digital logic, PCBs, and the software around them.",
  currently: "Rev A of the TSSI/RTML board: the 2027 lamp check and a 50–60 V high-voltage detector.",
  lastUpdated: "December 2026",
  email: "krishvenu9@gmail.com",
  github: "https://github.com/KrishLOL",
  linkedin: "https://www.linkedin.com/in/srikrishna-venugopal-7562362a6",
  resume: "/resume.pdf",
  facts: [
    { label: "Design team", value: "Western Formula Racing, electrical" },
    { label: "Based in", value: "London, ON · from Mississauga" },
    { label: "Building", value: "Purpleprint, live at purpleprint.engineering" },
  ],
};

export const experience = [
  {
    role: "Electrical Team Member",
    org: "Western Formula Racing (FSAE Electric)",
    dates: "Oct 2026 to now",
  },
  {
    role: "Founder and Lead Engineer",
    org: "UWaterloo EV Challenge, St. Francis Xavier SS",
    // TODO: start date
    dates: "TODO: start to Jun 2025",
  },
  {
    role: "Builder",
    org: "Purpleprint",
    dates: "Aug 2026 to now",
  },
  {
    role: "Co-founder and Lead Developer",
    org: "Scoreboard",
    // TODO: start month
    dates: "2026 to now",
  },
  {
    role: "Kitchen Staff",
    org: "Chuck's Roadhouse",
    // TODO: city and months
    dates: "2026",
  },
  {
    role: "Pharmacy Assistant (Volunteer)",
    org: "Mississauga, ON",
    // TODO: start month
    dates: "2024 to Aug 2025",
  },
  {
    role: "Private Academic Tutor",
    org: "Self-employed, 20 to 30 students",
    dates: "Sep 2023 to May 2025",
  },
];

export const skills = [
  {
    group: "Hardware & PCB",
    items: ["Altium Designer", "Schematic capture and ERC", "74HC-series digital logic", "KiCad (learning)"],
  },
  {
    group: "CAD",
    items: ["Onshape", "SolidWorks (learning)"],
  },
  {
    group: "Programming",
    items: ["Java", "TypeScript", "Next.js and React", "PostgreSQL with Prisma", "Python (learning)"],
  },
  {
    group: "Tools",
    items: ["Git and GitHub", "Claude Code", "VS Code", "Excel"],
  },
];

export const education = [
  {
    school: "Western University",
    detail: "BESc Electrical Engineering, Artificial Intelligence Systems Engineering option",
    dates: "2025 to 2031 (expected)",
  },
  {
    school: "St. Francis Xavier Secondary School",
    detail: "IB Diploma, Mississauga",
    dates: "Graduated Jun 2025",
  },
];
