import { expect, test } from '@playwright/test';

test('P1 C1, C2, P3 C1, C2, C3, C4, P4 C7: a visitor reads who this is and finds the buttons, the figures, the highlights, the projects and the contact cards', async ({
  page,
}) => {
  await page.goto('/');

  // The snapshot checks the order, and `/url` where each link points.
  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - main:
      - paragraph: Cochabamba, Bolivia (UTC−4) · Available for remote roles in US time zones
      - heading "Carlos Gomez" [level=1]
      - paragraph: Senior Mobile Engineer · iOS & Android
      - paragraph: /^Senior mobile engineer with over 20 years .* core to how I work\\.$/
      - link "See projects":
        - /url: "#projects"
      - link "View CV":
        - /url: /cv
      - link "Get in touch":
        - /url: "#contact"
      - list:
        - listitem:
          - paragraph: Software
          - paragraph: 20+ years
          - paragraph: Since 2005, from Java to native mobile
        - listitem:
          - paragraph: iOS
          - paragraph: 16 years
          - paragraph: From Objective-C in 2010 to SwiftUI
        - listitem:
          - paragraph: App Store
          - paragraph: 4.8/5 rating
          - paragraph: The smart-home apps where Modes shipped
        - listitem:
          - paragraph: GitHub
          - paragraph: 5 public projects
          - paragraph: bstack · taintlint · weave · craft · QuantumDungeonTools
      - list:
        - listitem:
          - link /^Projects 6 /:
            - /url: /projects
            - paragraph: Projects
            - paragraph: "6"
            - paragraph: Developer tools, libraries and web apps
        - listitem:
          - link /^Writing 0 /:
            - /url: /writing
            - paragraph: Writing
            - paragraph: "0"
            - paragraph: Posts and articles. Nothing published yet
      - heading "Highlights" [level=2]
      - list:
        - listitem:
          - heading "Ships the same features on two platforms" [level=3]
          - paragraph: Started Modes — the smart-home automation engine behind Home, Away, Vacation and Night — and took its first release out single-handedly on both iOS and Android, in apps used by tens of thousands of people and rated 4.8/5 on the App Store.
        - listitem:
          - heading "Built and shipped a white-label SDK" [level=3]
          - paragraph: The Dosh Rewards SDK, embedded in partner apps under their own branding, with partner authentication, an independent release pipeline and a generated public-interface test that blocks breaking API changes.
        - listitem:
          - heading "Brings AI into the development process itself" [level=3]
          - paragraph: Wrote the Claude Code agents, and built with my team lead the skills and automated CI review step, that my last iOS team used, while completing an MSc in AI-driven software product development (97.5/100 average) and publishing open-source developer tooling built the same way.
      - heading "Projects" [level=2]
      - link "All projects":
        - /url: /projects
      - list:
        - listitem:
          - link /^bstack /:
            - /url: https://github.com/bettogamer/bstack
            - heading "bstack" [level=3]
            - paragraph: A development process for Claude Code, packaged as a plugin. A rule you keep repeating stops being prose and becomes a check that enforces itself.
            - paragraph: JavaScript · Node · Claude Code
        - listitem:
          - link /^taintlint /:
            - /url: https://github.com/bettogamer/taintlint
            - heading "taintlint" [level=3]
            - paragraph: Static analysis for World of Warcraft addon Lua, published on npm and as a reusable GitHub Action. Catches a class of runtime errors that otherwise only surface mid-combat.
            - paragraph: TypeScript · Node · Lua
        - listitem:
          - link /^weave /:
            - /url: https://github.com/bettogamer/weave
            - heading "weave" [level=3]
            - paragraph: Fine-grained signal reactivity in pure Lua 5.1, in the style of SolidJS and Fusion, with 192 headless tests and a documented stable API.
            - paragraph: Lua
      - heading "Contact" [level=2]
      - list:
        - listitem:
          - link "Email betto.gomez@icloud.com":
            - /url: mailto:betto.gomez@icloud.com
        - listitem:
          - link "LinkedIn in/c-alberto-gomez":
            - /url: https://www.linkedin.com/in/c-alberto-gomez/
        - listitem:
          - link "GitHub @bettogamer":
            - /url: https://github.com/bettogamer
  `);

  // A click on the title makes Tab continue from there, past the links of the header.
  await page.getByRole('heading', { level: 1 }).click();
  for (const name of [
    /^See projects/,
    /^View CV/,
    /^Get in touch/,
    /^Projects 6/,
    /^Writing 0/,
    /^All projects/,
    /^bstack/,
    /^taintlint/,
    /^weave/,
    /^Email/,
    /^LinkedIn/,
    /^GitHub/,
  ]) {
    await page.keyboard.press('Tab');
    await expect(
      page.getByRole('main').getByRole('link', { name }),
    ).toBeFocused();
  }

  const sidewaysScroll = await page.evaluate(() => {
    const { scrollWidth, clientWidth } = document.documentElement;
    return scrollWidth - clientWidth;
  });
  expect(sidewaysScroll, 'pixels of sideways scroll').toBe(0);
});

test('N3: an arrow marks the contact cards that leave the site', async ({
  page,
}) => {
  await page.goto('/');
  // The arrow is hidden from screen readers, so the snapshot of `main` does not see it.
  await expect(page.locator('#contact a')).toHaveText([
    /^\s*Email\s*betto/,
    /^\s*LinkedIn\s*↗\s*in\//,
    /^\s*GitHub\s*↗\s*@/,
  ]);
});
