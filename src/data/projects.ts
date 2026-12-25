import { gitHubLink, type SiteLink } from './links';

/** Something the owner built, with the link that opens it. */
export interface Project extends SiteLink {
  description: string;
  technologies: string;
}

/** The projects that the home page shows, in order. */
export const featuredProjects: Project[] = [
  {
    label: 'bstack',
    href: `${gitHubLink.href}/bstack`,
    description:
      'A development process for Claude Code, packaged as a plugin. A rule you keep repeating stops being prose and becomes a check that enforces itself.',
    technologies: 'JavaScript · Node · Claude Code',
  },
  {
    label: 'taintlint',
    href: `${gitHubLink.href}/taintlint`,
    description:
      'Static analysis for World of Warcraft addon Lua, published on npm and as a reusable GitHub Action. Catches a class of runtime errors that otherwise only surface mid-combat.',
    technologies: 'TypeScript · Node · Lua',
  },
  {
    label: 'weave',
    href: `${gitHubLink.href}/weave`,
    description:
      'Fine-grained signal reactivity in pure Lua 5.1, in the style of SolidJS and Fusion, with 192 headless tests and a documented stable API.',
    technologies: 'Lua',
  },
];
