import { expect, test } from '@playwright/test';

test('P7 C1: a visitor reads what the owner builds and finds the two section cards and the projects', async ({
  page,
}) => {
  await page.goto('/');

  // The snapshot checks the order, and `/url` where each link points.
  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - main:
      - paragraph: /^Updated \\d{4}-\\d{2}-\\d{2}$/
      - heading "Carlos Gomez" [level=1]
      - paragraph: I build developer tools for coding with AI agents, and libraries for World of Warcraft addons.
      - paragraph: "This is where my work lives: the projects I have shipped and, from the first one on, what I write about building them."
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
            - paragraph: Static analysis for World of Warcraft addon Lua, published on npm and as a reusable GitHub Action. Catches a class of runtime errors that otherwise only surface mid-combat. Updated for each new World of Warcraft version.
            - paragraph: TypeScript · Node · Lua
        - listitem:
          - link /^weave /:
            - /url: https://github.com/bettogamer/weave
            - heading "weave" [level=3]
            - paragraph: Fine-grained signal reactivity in pure Lua 5.1, in the style of SolidJS and Fusion, with 192 headless tests and a documented stable API.
            - paragraph: Lua
  `);

  // A click on the title makes Tab continue from there, past the links of the header.
  await page.getByRole('heading', { level: 1 }).click();
  for (const name of [
    /^Projects 6/,
    /^Writing 0/,
    /^All projects/,
    /^bstack/,
    /^taintlint/,
    /^weave/,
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
