// Draws the images of public/share/. Run by hand when one of their texts changes:
//   node scripts/draw-share-images.ts
// It is not part of the build: it needs Georgia and Chrome, which the machine that publishes may not have.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

interface ShareImage {
  /** The page it belongs to, and the name of its file. */
  page: string;
  label: string;
  title: string;
  line: string;
}

const shareImages: ShareImage[] = [
  {
    page: 'home',
    label: 'SENIOR MOBILE ENGINEER · IOS & ANDROID',
    title: 'Carlos Gomez',
    line: '20+ years in software · 16 years in iOS · Swift & Kotlin',
  },
  {
    page: 'cv',
    label: 'CURRICULUM VITAE',
    // Spaces that do not break keep the job title on one line.
    title: 'Carlos Gomez — Senior\u00a0Mobile\u00a0Engineer',
    line: 'Skills · Experience · Education · Languages · PDF',
  },
  {
    page: 'projects',
    label: 'PROJECTS',
    title: 'Web apps, developer tools and libraries',
    line: 'For Claude Code, World of Warcraft addons and the web',
  },
  {
    page: 'writing',
    label: 'WRITING',
    title: 'Posts and articles',
    line: 'Short posts and longer articles, in one place',
  },
];

const pathOf = (path: string) =>
  fileURLToPath(new URL(`../${path}`, import.meta.url));

// The colours of the site, from the one place that defines them.
const colours = readFileSync(pathOf('src/styles/global.css'), 'utf8')
  .match(/--color-[\w-]+:[^;]+;/g)!
  .join('');

const template = `<!doctype html>
<style>
  :root { ${colours} }
  * { box-sizing: border-box; margin: 0; }
  body {
    display: flex; flex-direction: column; width: 1200px; height: 630px;
    padding: 88px 72px 48px 58px; border-left: 14px solid var(--color-accent);
    background: var(--color-paper); color: var(--color-ink); font-family: system-ui, sans-serif;
  }
  #label { font-size: 26px; line-height: 32px; font-weight: 600; letter-spacing: 0.1em; color: var(--color-accent); }
  main { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 28px; }
  h1 { font: bold 68px/1.15 Georgia; text-wrap: balance; }
  #line { font-size: 30px; line-height: 40px; color: var(--color-muted); }
  footer { position: relative; padding-top: 18px; border-top: 2px solid var(--color-line); }
  #domain { font-size: 28px; line-height: 32px; font-weight: 700; }
  #place { margin-top: 4px; font-size: 28px; line-height: 40px; color: var(--color-muted); }
  #dot { position: absolute; top: 26px; right: 0; width: 16px; height: 16px; border-radius: 50%; background: var(--color-accent); }
</style>
<p id="label"></p>
<main><h1></h1><p id="line"></p></main>
<footer>
  <p id="domain">bettogamer.github.io</p>
  <p id="place">Cochabamba, Bolivia (UTC−4) · Available for remote roles in US time zones</p>
  <div id="dot"></div>
</footer>`;

const browser = await chromium.launch({ channel: 'chrome' });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const { page, label, title, line } of shareImages) {
  await tab.setContent(template);
  await tab.evaluate(
    (texts) => {
      for (const [selector, text] of Object.entries(texts)) {
        document.querySelector(selector)!.textContent = text;
      }
    },
    { '#label': label, h1: title, '#line': line },
  );
  await tab.screenshot({ path: pathOf(`public/share/${page}.png`) });
}
await browser.close();
