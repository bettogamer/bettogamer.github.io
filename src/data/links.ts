export interface SiteLink {
  label: string;
  href: string;
}

/** The pages and sections that the navigation shows, in order. */
export const navigationLinks: SiteLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Contact', href: '/#contact' },
];

export const linkedInLink: SiteLink = {
  label: 'LinkedIn',
  href: 'https://www.linkedin.com/in/c-alberto-gomez/',
};
