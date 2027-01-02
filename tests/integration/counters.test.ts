import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import {
  copyFileSync,
  cpSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const repository = fileURLToPath(new URL('../../', import.meta.url));

/** The text of every link to `href`, as a screen reader says it: without its arrow. */
function linkTexts(html: string, href: string): string[] {
  return [...html.matchAll(/<a\b([^>]*)>(.*?)<\/a>/gs)]
    .filter(([, attributes]) => attributes.includes(`href="${href}"`))
    .map(([, , content]) =>
      content
        .replace(/<span\b[^>]*aria-hidden="true"[^>]*>.*?<\/span>/gs, '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim(),
    );
}

const count = (html: string, pattern: RegExp) =>
  [...html.matchAll(pattern)].length;

/** What a visitor reads in a build: the lists of the two pages, and the counters that announce them. */
function readCounters(dist: string) {
  const read = (page: string) => readFileSync(join(dist, page), 'utf8');
  const mainOf = (html: string) =>
    html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  const home = mainOf(read('index.html'));
  const navigations = [
    'index.html',
    'projects/index.html',
    'writing/index.html',
    'cv/index.html',
  ].map((page) => {
    const html = read(page);
    const header = html.slice(
      html.indexOf('<header'),
      html.indexOf('</header>'),
    );
    // The one of the computer and the menu of the phone.
    const lists = [...header.matchAll(/<nav\b.*?<\/nav>/gs)].map(([nav]) => [
      ...linkTexts(nav, '/projects'),
      ...linkTexts(nav, '/writing'),
    ]);
    return { page, lists };
  });
  return {
    listedProjects: count(mainOf(read('projects/index.html')), /<h2\b/g),
    listedPublications: count(mainOf(read('writing/index.html')), /<li\b/g),
    navigations,
    // The number of a card comes right after its name.
    cards: [...linkTexts(home, '/projects'), ...linkTexts(home, '/writing')]
      .map((text) => text.match(/^(?:Projects|Writing) \d+\b/)?.[0])
      .filter((text) => text !== undefined),
  };
}

function expectedCounters(projects: number, publications: number) {
  const counters = [`Projects ${projects}`, `Writing ${publications}`];
  return {
    listedProjects: projects,
    listedPublications: publications,
    navigations: [
      'index.html',
      'projects/index.html',
      'writing/index.html',
      'cv/index.html',
    ].map((page) => ({ page, lists: [counters, counters] })),
    cards: counters,
  };
}

test('P7 C7: the header, the phone menu and the cards of the home page count the 6 projects and the 0 publications that are listed', () => {
  assert.deepEqual(
    readCounters(join(repository, 'dist')),
    expectedCounters(6, 0),
  );
});

test('P7 C7: a project added to the data changes every counter, and no other text is edited', () => {
  // A copy of the site outside the repository, which shares everything but the sources.
  const copy = mkdtempSync(join(tmpdir(), 'site-counters-'));
  try {
    for (const entry of readdirSync(repository, { withFileTypes: true })) {
      const from = join(repository, entry.name);
      const to = join(copy, entry.name);
      if (['dist', '.astro'].includes(entry.name)) continue;
      if (entry.name === 'src') cpSync(from, to, { recursive: true });
      else if (entry.isDirectory()) symlinkSync(from, to, 'junction');
      else copyFileSync(from, to);
    }
    const data = join(copy, 'src/data/projects.ts');
    const before = readFileSync(data, 'utf8');
    const after = before.replace(
      'export const projects: Project[] = [\n',
      `$&  {
    name: 'Invented',
    type: 'library',
    status: 'finished',
    description: 'A project that only this test has.',
    technologies: 'Lua',
    note: 'Invented',
  },
`,
    );
    assert.notEqual(after, before, 'the project was added to the data');
    writeFileSync(data, after);
    execSync('npm run build', { cwd: copy, stdio: 'pipe' });
    assert.deepEqual(readCounters(join(copy, 'dist')), expectedCounters(7, 0));
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
});
