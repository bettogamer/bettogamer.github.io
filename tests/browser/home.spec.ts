import { expect, test } from '@playwright/test';

test('P1 C1, C2, P3 C1, C2, C4: a visitor reads who this is and finds the buttons, the figures, the projects and the contact cards', async ({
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
      - heading "Projects" [level=2]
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
    /^Get in touch/,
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
