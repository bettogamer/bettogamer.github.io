import type { SiteLink } from './links';
import { projects } from './projects';
import { publications } from './publications';

/** A page of the navigation. One that lists things says how many. */
export interface NavigationLink extends SiteLink {
  count?: number;
}

/** A page that lists the owner's work, as the home page announces it. */
export interface Section extends NavigationLink {
  count: number;
  detail: string;
}

const projectsSection: Section = {
  label: 'Projects',
  href: '/projects',
  count: projects.length,
  detail: 'Developer tools, libraries and web apps',
};

const writingSection: Section = {
  label: 'Writing',
  href: '/writing',
  count: publications.length,
  detail: 'Posts and articles. Nothing published yet',
};

/** The section cards of the home page, in order. */
export const sections: Section[] = [projectsSection, writingSection];

/** The pages and sections that the navigation shows, in order. */
export const navigationLinks: NavigationLink[] = [
  { label: 'Home', href: '/' },
  { label: 'CV', href: '/cv' },
  projectsSection,
  writingSection,
  { label: 'Contact', href: '/#contact' },
];
