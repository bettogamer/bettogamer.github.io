import { owner } from './owner';

export interface SiteLink {
  label: string;
  href: string;
}

export const linkedInLink: SiteLink = {
  label: 'LinkedIn',
  href: 'https://www.linkedin.com/in/c-alberto-gomez/',
};

export const gitHubLink: SiteLink = {
  label: 'GitHub',
  href: `https://github.com/${owner.userName}`,
};

/** The owner's profiles on other sites, in order. */
export const elsewhereLinks: SiteLink[] = [linkedInLink, gitHubLink];

/** The ways to reach the owner that the footer lists, in order. */
export const contactLinks: SiteLink[] = [
  { label: 'betto.gomez@icloud.com', href: 'mailto:betto.gomez@icloud.com' },
  ...elsewhereLinks,
];
