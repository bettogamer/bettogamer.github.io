import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const html = readFileSync(
  new URL('../../dist/projects/index.html', import.meta.url),
  'utf8',
);

// What a browser without JavaScript shows as content: neither scripts, templates nor comments.
const main = html
  .slice(html.indexOf('<main'), html.indexOf('</main>'))
  .replace(/<(script|template)\b.*?<\/\1>|<!--.*?-->/gs, '');

const expectedCards = [
  {
    name: 'bstack',
    texts: [
      'Developer tool',
      'A development process for Claude Code, packaged as a plugin. A rule you keep repeating stops being prose and becomes a check that enforces itself.',
      'JavaScript · Node · Claude Code',
      'GitHub ↗',
    ],
    addresses: ['https://github.com/bettogamer/bstack'],
  },
  {
    name: 'taintlint',
    texts: [
      'Developer tool',
      'Static analysis for World of Warcraft addon Lua, published on npm and as a reusable GitHub Action. Catches a class of runtime errors that otherwise only surface mid-combat.',
      'TypeScript · Node · Lua',
      'GitHub ↗',
      'npm ↗',
    ],
    addresses: [
      'https://github.com/bettogamer/taintlint',
      'https://www.npmjs.com/package/taintlint',
    ],
  },
  {
    name: 'weave',
    texts: [
      'Library',
      'Fine-grained signal reactivity in pure Lua 5.1, in the style of SolidJS and Fusion, with 192 headless tests and a documented stable API.',
      'Lua',
      'GitHub ↗',
    ],
    addresses: ['https://github.com/bettogamer/weave'],
  },
  {
    name: 'craft',
    texts: [
      'Library',
      'UI component library for World of Warcraft addons: 29 components on semantic design tokens with live theme switching and no external dependencies.',
      'Lua',
      'GitHub ↗',
      'CurseForge ↗',
    ],
    addresses: [
      'https://github.com/bettogamer/craft',
      'https://www.curseforge.com/wow/addons/craft-browser',
    ],
  },
  {
    name: 'Pronóstico Mundial 2026',
    texts: [
      'Web app',
      'World Cup prediction tournament app, used live by 108 participants: live scores, push notifications, automatic scoring. BRD → PRD → FSD with Gherkin criteria, and custom Claude Code skills that implement and review each use case against the spec.',
      'Next.js · TypeScript · Supabase · Drizzle · Vercel',
      'No longer online',
    ],
    addresses: [],
  },
  {
    name: 'SimonCloud',
    texts: [
      'Web app',
      'Academic storage platform for Universidad Mayor de San Simón with an on-premise RAG assistant over MCP. 31 ADRs, 12 custom agents, and CI that enforces traceability, ≥90% coverage and hexagonal-architecture fitness rules.',
      'NestJS · React · PostgreSQL · RabbitMQ · MinIO · Ollama · MCP',
      'Private repository',
    ],
    addresses: [],
  },
];

test('P5 C8: the published page has the six cards, with their texts and links', () => {
  // The name of each project is a heading, and its card goes on until the next one.
  const cards = main
    .split(/(?=<h2\b)/)
    .slice(1)
    .map((card) => {
      // Each run of text between two tags, except that an arrow stays with its word.
      const lines = card
        .replace(/\s*<span aria-hidden="true">\s*↗\s*<\/span>/g, ' ↗')
        .split(/<[^>]*>/)
        .map((line) => line.replace(/\s+/g, ' ').trim())
        .filter((line) => line !== '');
      return {
        name: lines[0],
        texts: lines.slice(1),
        addresses: [...card.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map(
          ([, address]) => address,
        ),
      };
    });
  assert.deepEqual(cards, expectedCards);
});

test('P5 C8: the published page hides nothing of its content', () => {
  assert.match(main, /<h2\b/, 'the page has cards');
  const hidden = [...main.matchAll(/<[a-z][^>]*>/g)]
    .map(([tag]) => tag)
    .filter((tag) =>
      /\s(?:hidden|inert)\b|\sclass="(?:[^"]*\s)?(?:hidden|invisible)[\s"]|display:\s*none|visibility:\s*hidden/.test(
        tag,
      ),
    );
  assert.deepEqual(hidden, []);
});
