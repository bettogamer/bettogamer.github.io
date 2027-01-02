import { expect, test } from '@playwright/test';

test('P7 C1, P9 C6: a visitor reads what the owner builds and finds the two section cards, the projects in progress and the latest post', async ({
  page,
}) => {
  await page.goto('/');

  // The snapshot checks the order, and `/url` where each link points.
  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - main:
      - paragraph: /^Updated \\d{4}-\\d{2}-\\d{2}$/
      - heading "Carlos Gomez" [level=1]
      - paragraph: I build developer tools for coding with AI agents, and libraries for World of Warcraft addons.
      - paragraph: "This is where my work lives: the projects I am building, the ones I have finished and, from the first one on, what I write about them."
      - list:
        - listitem:
          - link /^Projects 6 /:
            - /url: /projects
            - paragraph: Projects
            - paragraph: "6"
            - paragraph: Developer tools, libraries and web apps
        - listitem:
          - link /^Writing 2 /:
            - /url: /writing
            - paragraph: Writing
            - paragraph: "2"
            - paragraph: Short posts and longer articles
      - heading "In progress" [level=2]
      - link "All projects":
        - /url: /projects
      - list:
        - listitem:
          - heading "bstack" [level=3]
          - paragraph: Developer tool
          - paragraph: A development process for Claude Code, packaged as a plugin. A rule you keep repeating stops being prose and becomes a check that enforces itself.
          - paragraph: JavaScript · Node · Claude Code
          - list:
            - listitem:
              - link "bstack on GitHub":
                - /url: https://github.com/bettogamer/bstack
        - listitem:
          - heading "Barebone" [level=3]
          - paragraph: Library
          - paragraph: "Headless UI library for World of Warcraft addons: behavior and looks live apart, so each addon brings its own styles and can switch them live."
          - paragraph: Lua
          - paragraph: Private repository
        - listitem:
          - heading "Briefly" [level=3]
          - paragraph: Web app
          - paragraph: Client portal where each client follows their projects and sends requests as text, dictation or files; each request turns into a piece of work they can see.
          - paragraph: Next.js · TypeScript · Supabase · Drizzle · Vercel
          - paragraph: Private repository
        - listitem:
          - heading "SimonCloud" [level=3]
          - paragraph: Web app
          - paragraph: Academic storage platform for Universidad Mayor de San Simón with an on-premise RAG assistant over MCP. 31 ADRs, 12 custom agents, and CI that enforces traceability, ≥90% coverage and hexagonal-architecture fitness rules.
          - paragraph: NestJS · React · PostgreSQL · RabbitMQ · MinIO · Ollama · MCP
          - paragraph: Private repository
      - heading "Latest post" [level=2]
      - link "All writing":
        - /url: /writing
      - paragraph: Post
      - paragraph: 2026-12-28
      - link "Post of 2026-12-28 on LinkedIn":
        - /url: https://www.linkedin.com/posts/sample-short-post
      - paragraph: This is a sample post. It only exists to try the site before the first real one, and it is never published.
      - paragraph:
        - text: The sample text names an address,
        - link "https://example.com/sample-post":
          - /url: https://example.com/sample-post
        - text: ", and ends with a hashtag. #SamplePost"
  `);

  // A click on the title makes Tab continue from there, past the links of the header.
  await page.getByRole('heading', { level: 1 }).click();
  for (const name of [
    /^Projects 6/,
    /^Writing 2/,
    /^All projects/,
    /^bstack on GitHub/,
    /^All writing/,
    /^Post of 2026-12-28 on LinkedIn/,
    /^https:\/\/example\.com\/sample-post/,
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
