import type { Project } from "../types";

const img = (name: string, alt: string, width: number, height: number) => ({
  src: `/images/purpleprint/${name}`,
  alt,
  width,
  height,
});

export const purpleprint: Project = {
  slug: "purpleprint",
  title: "Purpleprint",
  context: "Personal project",
  role: "Solo · design, build, deploy",
  date: "Aug 2026 to now",
  status: "Live",
  summary:
    "Course and professor reviews for Western Engineering, with the catalogue checked against the Academic Calendar.",
  specs: [
    "307 courses and 74 professors",
    "@uwo.ca sign-in, anonymous reviews, moderation queue",
    "89 unit and 24 end-to-end tests in CI",
  ],
  thumbnail: img(
    "card.webp",
    "Purpleprint's Degree Roadmap page showing Year 2 Software Engineering courses by term",
    1000,
    625,
  ),
  order: 2,
  featured: true,
  links: [
    { label: "purpleprint.engineering", href: "https://www.purpleprint.engineering" },
    { label: "GitHub repo", href: "https://github.com/KrishLOL/Purple-Print" },
  ],
  facts: [
    { label: "Role", value: "Solo" },
    { label: "Started", value: "16 Aug 2026" },
    { label: "Status", value: "Live on Vercel" },
    { label: "Frontend", value: "Next.js 16, React 19, TypeScript, Tailwind v4" },
    { label: "Data", value: "PostgreSQL (Neon), Prisma 7" },
    { label: "Auth", value: "Auth.js v5, one-time email code" },
    { label: "Quality", value: "Zod, Sentry, Vitest, Playwright, GitHub Actions" },
    { label: "Licence", value: "MIT" },
  ],
  sections: [
    {
      heading: "Problem",
      blocks: [
        {
          type: "p",
          text: "Choosing courses at Western Engineering runs on group chats and word of mouth. General review sites don't know how the program fits together: which courses are core for your discipline, what term they fall in, or what they unlock.",
        },
      ],
    },
    {
      heading: "My role",
      blocks: [
        {
          type: "p",
          text: "All of it. I designed the site, wrote the code and tests, built the data pipeline, and run it in production.",
        },
      ],
    },
    {
      heading: "What I built",
      blocks: [
        {
          type: "figure",
          image: img("home-hero.webp", "Purpleprint home page with the headline 'Know before you register.' and a search bar", 1600, 438),
          caption: "Home. Search across courses, professors and topics.",
        },
        {
          type: "list",
          items: [
            "Browse with filters kept in the URL, over a virtualized list, so 307 courses scroll smoothly and any filtered view can be shared as a link.",
            "A compare view for courses side by side.",
            "A degree roadmap for each discipline, built from the official progression sheets, with overlays for the AISE and Biomedical options.",
            "A prerequisite graph parsed from the calendar's free-text prerequisites.",
            "Open Graph images for every course and professor page, plus a sitemap.",
          ],
        },
        {
          type: "figure",
          image: img("roadmap.webp", "Degree Roadmap page: Year 2 courses for Software Engineering split into Fall and Winter terms", 1600, 1000),
          caption: "Degree Roadmap. Courses laid out term by term from the official progression sheets.",
        },
        {
          type: "figure",
          image: img("paths.webp", "Prerequisite Paths page for Chemical Engineering showing course cards grouped by prerequisite", 1600, 1000),
          caption: "Prerequisite Paths. Drawn from the same free-text prerequisites shown on each course page.",
        },
      ],
    },
    {
      heading: "Key decisions",
      blocks: [
        {
          type: "list",
          items: [
            "A typed code instead of a magic link. Western's mail scanning (Microsoft 365 Defender) opened sign-in links before students did and used up the token. I tried three link designs before switching to a 6-digit code that a person has to read and type.",
            "Anonymous but verified. Only @uwo.ca addresses can sign in, and a review shows nothing but a self-declared discipline and class year.",
            "Moderation before anything goes public. Profanity and allegation screening runs before a review publishes. Three reports send a review to a moderator queue with an action log.",
            "Rate limits in Postgres. Serverless functions don't share memory, so an in-memory counter under-counts in production.",
            "Bayesian-smoothed ratings, so two 5-star reviews don't outrank forty 4-star ones.",
            "Data that checks itself. Every July a Vercel cron starts a GitHub Action that checks each course against the calendar and each professor against the faculty rosters, then opens a pull request. Merging it reseeds production. The first run fixed 150 courses.",
          ],
        },
      ],
    },
    {
      heading: "Results",
      blocks: [
        {
          type: "list",
          items: [
            "Live at purpleprint.engineering.",
            "307 courses and 74 professors, checked against the Academic Calendar and department faculty rosters.",
            "About 60 commits between 16 Aug and 12 Dec 2026.",
            "89 unit tests (Vitest) and 24 end-to-end tests (Playwright) run on every push.",
          ],
        },
      ],
    },
    {
      heading: "What I'd do differently",
      blocks: [
        {
          type: "p",
          text: "Start with the code sign-in. Three rounds of link-based sign-in taught me that anything a GET request can reach, a mail scanner reaches first.",
        },
      ],
    },
  ],
};
