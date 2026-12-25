/** An achievement of the owner, worded as in the CV. */
export interface Highlight {
  title: string;
  description: string;
}

/** The achievements that the home page shows, in order. */
export const careerHighlights: Highlight[] = [
  {
    title: 'Ships the same features on two platforms',
    description:
      'Started Modes — the smart-home automation engine behind Home, Away, Vacation and Night — and took its first release out single-handedly on both iOS and Android, in apps used by tens of thousands of people and rated 4.8/5 on the App Store.',
  },
  {
    title: 'Built and shipped a white-label SDK',
    description:
      'The Dosh Rewards SDK, embedded in partner apps under their own branding, with partner authentication, an independent release pipeline and a generated public-interface test that blocks breaking API changes.',
  },
  {
    title: 'Brings AI into the development process itself',
    description:
      'Wrote the Claude Code agents, and built with my team lead the skills and automated CI review step, that my last iOS team used, while completing an MSc in AI-driven software product development (97.5/100 average) and publishing open-source developer tooling built the same way.',
  },
];
