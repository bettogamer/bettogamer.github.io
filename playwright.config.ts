import { defineConfig } from '@playwright/test';

const url = `http://localhost:${process.env.SITE_PORT || 43210}`;

export default defineConfig({
  testDir: 'tests/browser',
  reporter: 'list',
  use: { baseURL: url, channel: 'chrome' },
  projects: [
    { name: 'phone', use: { viewport: { width: 390, height: 844 } } },
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    // Run by an agent, Astro sends `preview` to the background and Playwright takes it for dead;
    // `--ignore-lock` keeps it in the foreground.
    command: 'npm run build && npm run preview -- --ignore-lock',
    // The sample posts do not change, so a post added to the site does not change what the tests read.
    env: { SAMPLE_POSTS: '1' },
    url,
    // A server already on the port may hold another build: fail instead of testing it.
    reuseExistingServer: false,
  },
});
