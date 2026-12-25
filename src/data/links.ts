import { owner } from './owner';

export interface SiteLink {
  label: string;
  href: string;
}

/** A way to reach the owner, with the address or user name written out. */
export interface ContactLink extends SiteLink {
  detail: string;
}

/** The pages and sections that the navigation shows, in order. */
export const navigationLinks: SiteLink[] = [
  { label: 'Home', href: '/' },
  { label: 'CV', href: '/cv' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Contact', href: '/#contact' },
];

export const linkedInLink: SiteLink = {
  label: 'LinkedIn',
  href: 'https://www.linkedin.com/in/c-alberto-gomez/',
};

export const gitHubLink: SiteLink = {
  label: 'GitHub',
  href: `https://github.com/${owner.userName}`,
};

/** The contact cards, in order. */
export const contactLinks: ContactLink[] = [
  {
    label: 'Email',
    href: 'mailto:betto.gomez@icloud.com',
    detail: 'betto.gomez@icloud.com',
  },
  { ...linkedInLink, detail: 'in/c-alberto-gomez' },
  { ...gitHubLink, detail: `@${owner.userName}` },
];

/** The profiles on other sites that the footer lists, in order. */
export const elsewhereLinks: SiteLink[] = [linkedInLink, gitHubLink];
