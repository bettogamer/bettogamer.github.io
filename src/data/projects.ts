import { gitHubLink, type SiteLink } from './links';

/** Every type of project, in the order of the filter, with the labels of its cards and of its button. */
export const projectTypes = {
  webApp: { label: 'Web app', filterLabel: 'Web apps' },
  developerTool: { label: 'Developer tool', filterLabel: 'Developer tools' },
  library: { label: 'Library', filterLabel: 'Libraries' },
} as const;

export type ProjectType = keyof typeof projectTypes;

interface ProjectDetails {
  name: string;
  type: ProjectType;
  description: string;
  technologies: string;
}

/** A project that can be opened. The first link is the main one. */
export interface LinkedProject extends ProjectDetails {
  links: [SiteLink, ...SiteLink[]];
  note?: never;
}

/** A project that cannot be opened, with a note that says why. */
export interface UnlinkedProject extends ProjectDetails {
  links?: never;
  note: string;
}

/** Something the owner built. */
export type Project = LinkedProject | UnlinkedProject;

function repositoryLink(repository: string): SiteLink {
  return {
    label: gitHubLink.label,
    href: `${gitHubLink.href}/${repository}`,
  };
}

/** The projects that the home page shows, in order. */
export const featuredProjects: LinkedProject[] = [
  {
    name: 'bstack',
    type: 'developerTool',
    description:
      'A development process for Claude Code, packaged as a plugin. A rule you keep repeating stops being prose and becomes a check that enforces itself.',
    technologies: 'JavaScript · Node · Claude Code',
    links: [repositoryLink('bstack')],
  },
  {
    name: 'taintlint',
    type: 'developerTool',
    description:
      'Static analysis for World of Warcraft addon Lua, published on npm and as a reusable GitHub Action. Catches a class of runtime errors that otherwise only surface mid-combat.',
    technologies: 'TypeScript · Node · Lua',
    links: [
      repositoryLink('taintlint'),
      { label: 'npm', href: 'https://www.npmjs.com/package/taintlint' },
    ],
  },
  {
    name: 'weave',
    type: 'library',
    description:
      'Fine-grained signal reactivity in pure Lua 5.1, in the style of SolidJS and Fusion, with 192 headless tests and a documented stable API.',
    technologies: 'Lua',
    links: [repositoryLink('weave')],
  },
];

/** Every project, in the order of the projects page: the featured ones first. */
export const projects: Project[] = [
  ...featuredProjects,
  {
    name: 'craft',
    type: 'library',
    description:
      'UI component library for World of Warcraft addons: 29 components on semantic design tokens with live theme switching and no external dependencies.',
    technologies: 'Lua',
    links: [
      repositoryLink('craft'),
      {
        label: 'CurseForge',
        href: 'https://www.curseforge.com/wow/addons/craft-browser',
      },
    ],
  },
  {
    name: 'Pronóstico Mundial 2026',
    type: 'webApp',
    description:
      'World Cup prediction tournament app, used live by 108 participants: live scores, push notifications, automatic scoring. BRD → PRD → FSD with Gherkin criteria, and custom Claude Code skills that implement and review each use case against the spec.',
    technologies: 'Next.js · TypeScript · Supabase · Drizzle · Vercel',
    note: 'No longer online',
  },
  {
    name: 'SimonCloud',
    type: 'webApp',
    description:
      'Academic storage platform for Universidad Mayor de San Simón with an on-premise RAG assistant over MCP. 31 ADRs, 12 custom agents, and CI that enforces traceability, ≥90% coverage and hexagonal-architecture fitness rules.',
    technologies:
      'NestJS · React · PostgreSQL · RabbitMQ · MinIO · Ollama · MCP',
    note: 'Private repository',
  },
];
