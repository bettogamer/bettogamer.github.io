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
      'In progress',
      'A development process for Claude Code, packaged as a plugin. A rule you keep repeating stops being prose and becomes a check that enforces itself.',
      'JavaScript · Node · Claude Code',
      'GitHub ↗',
    ],
    addresses: ['https://github.com/bettogamer/bstack'],
  },
  {
    name: 'Barebone',
    texts: [
      'Library',
      'In progress',
      'Headless UI library for World of Warcraft addons: behavior and looks live apart, so each addon brings its own styles and can switch them live.',
      'Lua',
      'Private repository',
    ],
    addresses: [],
  },
  {
    name: 'Briefly',
    texts: [
      'Web app',
      'In progress',
      'Client portal where each client follows their projects and sends requests as text, dictation or files; each request turns into a piece of work they can see.',
      'Next.js · TypeScript · Supabase · Drizzle · Vercel',
      'Private repository',
    ],
    addresses: [],
  },
  {
    name: 'SimonCloud',
    texts: [
      'Web app',
      'In progress',
      'Academic storage platform for Universidad Mayor de San Simón with an on-premise RAG assistant over MCP. 31 ADRs, 12 custom agents, and CI that enforces traceability, ≥90% coverage and hexagonal-architecture fitness rules.',
      'NestJS · React · PostgreSQL · RabbitMQ · MinIO · Ollama · MCP',
      'Private repository',
    ],
    addresses: [],
  },
  {
    name: 'taintlint',
    texts: [
      'Developer tool',
      'Finished',
      'Static analysis for World of Warcraft addon Lua, published on npm and as a reusable GitHub Action. Catches a class of runtime errors that otherwise only surface mid-combat. Updated for each new World of Warcraft version.',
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
      'Finished',
      'Fine-grained signal reactivity in pure Lua 5.1, in the style of SolidJS and Fusion, with 192 headless tests and a documented stable API.',
      'Lua',
      'GitHub ↗',
    ],
    addresses: ['https://github.com/bettogamer/weave'],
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

test('P8 C9: the published page does not show the notice of no matches', () => {
  assert.doesNotMatch(main, /No projects match/);
});

test('P8 C9: search engines and shared links get the description of the page', () => {
  const descriptions = [...html.matchAll(/<meta\b[^>]*>/g)]
    .map(([tag]) => tag)
    .filter((tag) => /\s(?:name|property)="(?:og:)?description"/.test(tag))
    .map((tag) => tag.match(/\scontent="([^"]*)"/)?.[1]);
  const expected =
    'Projects by Carlos Gomez: developer tools and libraries for Claude Code and World of Warcraft addons, and web apps built solo with agent-assisted workflows.';
  assert.deepEqual(descriptions, [expected, expected]);
});
