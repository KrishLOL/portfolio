import type { Project } from "../types";
import { dishpatch } from "./dishpatch";
import { scoreboard, stainedGlass, thisSite } from "./more-work";
import { purpleprint } from "./purpleprint";
import { tssiRtml } from "./tssi-rtml";
import { uwEvChallenge } from "./uw-ev-challenge";

export const projects: Project[] = [
  tssiRtml,
  purpleprint,
  dishpatch,
  uwEvChallenge,
  scoreboard,
  stainedGlass,
  thisSite,
].sort((a, b) => a.order - b.order);

export const featuredProjects = projects.filter((p) => p.featured);
export const moreWork = projects.filter((p) => !p.featured);
export const projectsWithPages = projects.filter((p) => p.sections?.length);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
