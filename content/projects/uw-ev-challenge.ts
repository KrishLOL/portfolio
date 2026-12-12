import type { Project } from "../types";

export const uwEvChallenge: Project = {
  slug: "uw-ev-challenge",
  title: "UWaterloo EV Challenge",
  context: "St. Francis Xavier SS",
  role: "Founder → lead engineer",
  // TODO: start date
  date: "Until Jun 2025",
  summary:
    "I started my high school's team, built the steering first, and ended up responsible for the whole car.",
  specs: [
    "Steering and subframe, then full-vehicle integration",
    "Aluminum tube frame",
    "Took the car from an empty build space to driving",
  ],
  order: 4,
  featured: true,
  facts: [
    { label: "School", value: "St. Francis Xavier SS, Mississauga" },
    { label: "Role", value: "Founder, then lead engineer" },
    { label: "Dates", value: "TODO: start to Jun 2025" },
    { label: "Frame", value: "Aluminum tube" },
    { label: "Team size", value: "TODO" },
  ],
  sections: [
    {
      heading: "Problem",
      blocks: [
        {
          type: "p",
          text: "The UWaterloo EV Challenge has high school teams design and build a small electric vehicle and compete with it. My school didn't have a team.",
        },
      ],
    },
    {
      heading: "My role",
      blocks: [
        {
          type: "p",
          text: "I founded the team and started on the steering and subframe. I moved up to lead engineer, responsible for the design and integration of the whole car, and for bringing new members up to speed.",
        },
      ],
    },
    {
      heading: "What I built",
      blocks: [
        {
          type: "p",
          text: "A simple car on an aluminum tube frame. TODO: what the steering setup was, the motor and battery, and any photos.",
        },
      ],
    },
    {
      heading: "Key decisions",
      blocks: [
        {
          type: "list",
          items: [
            "Split the car into subsystems and gave each one an owner, so new members had a clear place to start.",
            "TODO: one technical decision from the build, for example why aluminum tube.",
          ],
        },
      ],
    },
    {
      heading: "Results",
      blocks: [
        {
          type: "p",
          text: "We went from an empty build space to a car that drives. TODO: competition result, if any.",
        },
      ],
    },
  ],
};
