import { gitHubLink, type SiteLink } from './links';

/** Every type of project, in the order of the filter, with the labels of its cards and of its button. */
export const projectTypes = {
  webApp: { label: 'Web app', filterLabel: 'Web apps' },
  developerTool: { label: 'Developer tool', filterLabel: 'Developer tools' },
  library: { label: 'Library', filterLabel: 'Libraries' },
} as const;

export type ProjectType = keyof typeof projectTypes;

/** Every status of a project, in the order of the filter, with the label of its cards and of its button. The owner says when a project changes its status. */
export const projectStatuses = {
  inProgress: { label: 'In progress' },
  finished: { label: 'Finished' },
} as const;

export type ProjectStatus = keyof typeof projectStatuses;

interface ProjectDetails {
  name: string;
  type: ProjectType;
  status: ProjectStatus;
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

/** Every project, in the order of the projects page: first the ones in progress. */
export const projects: Project[] = [
  {
    name: 'bstack',
    type: 'developerTool',
    status: 'inProgress',
    description:
      'A development process for Claude Code, packaged as a plugin. A rule you keep repeating stops being prose and becomes a check that enforces itself.',
    technologies: 'JavaScript · Node · Claude Code',
    links: [repositoryLink('bstack')],
  },
  {
    name: 'Barebone',
    type: 'library',
    status: 'inProgress',
    description:
      'Headless UI library for World of Warcraft addons: behavior and looks live apart, so each addon brings its own styles and can switch them live.',
    technologies: 'Lua',
    note: 'Private repository',
  },
  {
    name: 'Briefly',
    type: 'webApp',
    status: 'inProgress',
    description:
      'Client portal where each client follows their projects and sends requests as text, dictation or files; each request turns into a piece of work they can see.',
    technologies: 'Next.js · TypeScript · Supabase · Drizzle · Vercel',
    note: 'Private repository',
  },
  {
    name: 'SimonCloud',
    type: 'webApp',
    status: 'inProgress',
    description:
      'Academic storage platform for Universidad Mayor de San Simón with an on-premise RAG assistant over MCP. 31 ADRs, 12 custom agents, and CI that enforces traceability, ≥90% coverage and hexagonal-architecture fitness rules.',
    technologies:
      'NestJS · React · PostgreSQL · RabbitMQ · MinIO · Ollama · MCP',
    note: 'Private repository',
  },
  {
    name: 'taintlint',
    type: 'developerTool',
    status: 'finished',
    description:
      'Static analysis for World of Warcraft addon Lua, published on npm and as a reusable GitHub Action. Catches a class of runtime errors that otherwise only surface mid-combat. Updated for each new World of Warcraft version.',
    technologies: 'TypeScript · Node · Lua',
    links: [
      repositoryLink('taintlint'),
      { label: 'npm', href: 'https://www.npmjs.com/package/taintlint' },
    ],
  },
  {
    name: 'weave',
    type: 'library',
    status: 'finished',
    description:
      'Fine-grained signal reactivity in pure Lua 5.1, in the style of SolidJS and Fusion, with 192 headless tests and a documented stable API.',
    technologies: 'Lua',
    links: [repositoryLink('weave')],
  },
];

/** The projects that the home page shows: the ones that can be opened. */
export const featuredProjects = projects.filter(
  (project): project is LinkedProject => project.links !== undefined,
);
