import assert from 'node:assert/strict';
import { execSync, spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { withSiteCopy } from './site-copy.ts';

/** Builds a copy of the site, with the sample posts or with no posts, and returns the HTML of `/writing`. */
function buildWriting(posts: 'sample' | 'none'): string {
  return withSiteCopy((copy) => {
    rmSync(join(copy, 'src/content/posts'), { recursive: true, force: true });
    execSync('npm run build', {
      cwd: copy,
      stdio: 'pipe',
      env: { ...process.env, SAMPLE_POSTS: posts === 'sample' ? '1' : '' },
    });
    const dist = posts === 'sample' ? 'dist-sample' : 'dist';
    return readFileSync(join(copy, dist, 'writing/index.html'), 'utf8');
  });
}

/** Builds a copy of the site whose only post has that text, and returns the HTML of `/writing`. */
function buildWritingWithPost(text: string): string {
  return withSiteCopy((copy) => {
    const posts = join(copy, 'src/content/posts');
    rmSync(posts, { recursive: true, force: true });
    mkdirSync(posts, { recursive: true });
    writeFileSync(
      join(posts, '2026-12-28-only.md'),
      `---
date: '2026-12-28'
network: LinkedIn
url: https://www.linkedin.com/posts/only
---

${text}
`,
    );
    const { status, stdout, stderr } = spawnSync('npm run build', {
      cwd: copy,
      encoding: 'utf8',
      shell: true,
      env: { ...process.env, SAMPLE_POSTS: '' },
    });
    assert.equal(status, 0, `the build ends well:\n${stdout}${stderr}`);
    return readFileSync(join(copy, 'dist/writing/index.html'), 'utf8');
  });
}

const sampleHtml = buildWriting('sample');

// What a browser without JavaScript shows as content: neither scripts, templates nor comments.
const main = sampleHtml
  .slice(sampleHtml.indexOf('<main'), sampleHtml.indexOf('</main>'))
  .replace(/<(script|template)\b.*?<\/\1>|<!--.*?-->/gs, '');

const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();

/** The text of a sample post, without the fields above it. */
const sampleText = (file: string) =>
  oneLine(
    readFileSync(
      new URL(`../sample-posts/${file}`, import.meta.url),
      'utf8',
    ).replace(/^---\n.*?\n---\n/s, ''),
  );

/** What search engines and shared links get as the description of the page. */
const descriptionsOf = (html: string) =>
  [...html.matchAll(/<meta\b[^>]*>/g)]
    .map(([tag]) => tag)
    .filter((tag) => /\s(?:name|property)="(?:og:)?description"/.test(tag))
    .map((tag) => tag.match(/\scontent="([^"]*)"/)?.[1]);

test('P9 C9: without JavaScript the page has the two posts, each with its whole text', () => {
  const cards = [...main.matchAll(/<li\b[^>]*>(.*?)<\/li>/gs)].map(([, card]) =>
    oneLine(card.replace(/<\/?a\b[^>]*>/g, '').replace(/<[^>]*>/g, ' ')),
  );
  assert.deepEqual(cards, [
    `Post 2026-12-28 View on LinkedIn ↗ ${sampleText('2026-12-28-short.md')}`,
    `Post 2026-12-10 View on LinkedIn ↗ ${sampleText('2026-12-10-long.md')}`,
  ]);
});

test('P9 C9: without JavaScript nothing of the page is hidden', () => {
  assert.match(main, /<li\b/, 'the page has cards');
  const hidden = [...main.matchAll(/<[a-z][^>]*>/g)]
    .map(([tag]) => tag)
    .filter((tag) =>
      /\s(?:hidden|inert)\b|\sclass="(?:[^"]*\s)?(?:hidden|invisible)[\s"]|display:\s*none|visibility:\s*hidden/.test(
        tag,
      ),
    );
  assert.deepEqual(hidden, []);
});

test('P9 C9: without JavaScript the page does not show the notice of no articles', () => {
  assert.doesNotMatch(main, /No articles yet/);
});

test('P9 C9: with posts, search engines and shared links get the description that tells what each one keeps', () => {
  const expected =
    'Writing by Carlos Gomez: short posts and longer articles, in one place. Each post keeps its text, its date and a link to where it first went out.';
  assert.deepEqual(descriptionsOf(sampleHtml), [expected, expected]);
});

test('P9 C9: with no publications the description says that nothing is published yet', () => {
  const expected =
    'Writing by Carlos Gomez: short posts and longer articles, in one place. Nothing is published yet; the first one will appear here.';
  assert.deepEqual(descriptionsOf(buildWriting('none')), [expected, expected]);
});

test('P9 C2: an address in the text keeps its own parentheses and ends before the punctuation or the dash after it', () => {
  const html = buildWritingWithPost(
    `Its own: https://en.wikipedia.org/wiki/Astro_(framework) and https://en.wikipedia.org/wiki/Mercury_(planet).
Around it (https://example.com/around), and both (https://en.wikipedia.org/wiki/Venus_(planet)).
Inside https://example.com/a_(b)/c?d=e. Glued https://example.com/long—and https://example.com/short–and.`,
  );
  const [, text = ''] =
    html.match(/<p class="whitespace-pre-wrap">(.*?)<\/p>/s) ?? [];
  const links = [...text.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gs)];
  const expected = [
    'https://en.wikipedia.org/wiki/Astro_(framework)',
    'https://en.wikipedia.org/wiki/Mercury_(planet)',
    'https://example.com/around',
    'https://en.wikipedia.org/wiki/Venus_(planet)',
    'https://example.com/a_(b)/c?d=e',
    'https://example.com/long',
    'https://example.com/short',
  ];
  assert.deepEqual(
    links.map(([, address]) => address),
    expected,
  );
  assert.deepEqual(
    links.map(([, , shown]) => oneLine(shown)),
    expected,
  );
});

test('P9 C1: a text with Markdown in it is published as it was written, and its images are not looked for', () => {
  const html = buildWritingWithPost(
    'An image in Markdown is ![alt](./missing.png), and **this** is bold.',
  );
  const [, text = ''] =
    html.match(/<p class="whitespace-pre-wrap">(.*?)<\/p>/s) ?? [];
  assert.equal(
    oneLine(text),
    'An image in Markdown is ![alt](./missing.png), and **this** is bold.',
  );
});
