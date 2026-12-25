import type { SiteLink } from './links';

/** The links from the head of the resume page down to its sections, in the order of the page. */
export const resumeSectionLinks: SiteLink[] = [
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Languages', href: '#languages' },
];
