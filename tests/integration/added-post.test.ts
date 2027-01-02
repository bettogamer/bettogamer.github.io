import assert from 'node:assert/strict';
import { execFileSync, execSync, spawnSync } from 'node:child_process';
import {
  cpSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { withSiteCopy } from './site-copy.ts';

const postsFolder = 'src/content/posts';

/** Adds the file of a post, as the build recipe says. Its address has the long number of the ones of LinkedIn. */
function addPost(copy: string, date: string, id: string) {
  mkdirSync(join(copy, postsFolder), { recursive: true });
  writeFileSync(
    join(copy, postsFolder, `${date}-${id}.md`),
    `---
date: '${date}'
network: LinkedIn
url: ${addressOf(id)}
---

The text of the post ${id}.
`,
  );
}

const addressOf = (id: string) =>
  `https://www.linkedin.com/posts/bettogamer_${id}-activity-7271234567890123456-AbCd`;

/** Commits what changed in `src/` of the copy, at noon of `day`. */
function commit(copy: string, day: string) {
  const git = (...args: string[]) =>
    execFileSync(
      'git',
      ['-c', 'user.name=Test', '-c', 'user.email=test@example.com', ...args],
      {
        cwd: copy,
        stdio: 'pipe',
        env: { ...process.env, GIT_COMMITTER_DATE: `${day}T12:00:00Z` },
      },
    );
  git('add', 'src');
  git('-c', 'commit.gpgsign=false', 'commit', '-m', `Commit of ${day}`);
}

/** Runs `use` on a copy of the site with no posts and a git history of its own. */
function withEmptySite<Result>(use: (copy: string) => Result): Result {
  return withSiteCopy((copy) => {
    rmSync(join(copy, postsFolder), { recursive: true, force: true });
    // Only the link goes: a commit made through it would end in the history of the repository.
    rmSync(join(copy, '.git'));
    execFileSync('git', ['init'], { cwd: copy, stdio: 'pipe' });
    commit(copy, '2026-12-01');
    return use(copy);
  });
}

/** Builds the copy and returns what a visitor reads in it about the publications. */
function buildAndRead(copy: string, timeZone = 'UTC') {
  execSync('npm run build', {
    cwd: copy,
    stdio: 'pipe',
    env: { ...process.env, TZ: timeZone },
  });
  const read = (page: string) =>
    readFileSync(join(copy, 'dist', page), 'utf8')
      .replace(/<script\b.*?<\/script>/gs, '')
      .replace(/<span\b[^>]*aria-hidden="true"[^>]*>.*?<\/span>/gs, '');
  const textsOf = (html: string, pattern: RegExp) =>
    [...html.matchAll(pattern)].map(([, content]) =>
      content
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim(),
    );
  const mainOf = (html: string) =>
    html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  // A card starts with the label "Post", its date and the link to the original.
  const postsOf = (html: string) =>
    [
      ...html.matchAll(
        />\s*Post\s*<\/p>\s*<p\b[^>]*>\s*([^<]*?)\s*<\/p>\s*<a\b[^>]*href="([^"]*)"/g,
      ),
    ].map(([, date, address]) => ({ date, address }));

  const home = read('index.html');
  const writing = mainOf(read('writing/index.html'));
  const [, latest = ''] = mainOf(home).split(/<h2\b[^>]*>\s*Latest post/);
  return {
    posts: postsOf(writing),
    filterButtons: textsOf(writing, /<button\b[^>]*>(.*?)<\/button>/gs),
    emptyNotice: writing.includes(
      'Nothing published yet. The first post will appear here.',
    ),
    // The navigation of the computer, and the menu of the phone.
    navigations: textsOf(
      home.slice(home.indexOf('<header'), home.indexOf('</header>')),
      /<a\b[^>]*href="\/writing"[^>]*>(.*?)<\/a>/gs,
    ),
    sectionCard: textsOf(
      mainOf(home),
      /<a\b[^>]*href="\/writing"[^>]*>(.*?)<\/a>/gs,
    )[0],
    latestPosts: postsOf(latest),
    updated: textsOf(home, /Updated\s*<span\b[^>]*>(.*?)<\/span>/gs),
  };
}

const shown = (date: string, id: string) => ({ date, address: addressOf(id) });

test('P9 C10: the file of a post is all it takes to put it in its place, to count it and to move the date of the last update', () => {
  withEmptySite((copy) => {
    assert.deepEqual(buildAndRead(copy), {
      posts: [],
      filterButtons: [],
      emptyNotice: true,
      navigations: ['Writing 0', 'Writing 0'],
      sectionCard: 'Writing 0 Posts and articles. Nothing published yet',
      latestPosts: [],
      updated: ['2026-12-01'],
    });

    addPost(copy, '2026-12-10', 'older');
    addPost(copy, '2026-12-28', 'newer');
    commit(copy, '2026-12-29');
    assert.deepEqual(buildAndRead(copy), {
      posts: [shown('2026-12-28', 'newer'), shown('2026-12-10', 'older')],
      filterButtons: ['All (2)', 'Posts (2)', 'Articles (0)'],
      emptyNotice: false,
      navigations: ['Writing 2', 'Writing 2'],
      sectionCard: 'Writing 2 Short posts and longer articles',
      latestPosts: [shown('2026-12-28', 'newer')],
      updated: ['2026-12-29'],
    });

    // One that is not the latest goes between the others, and the home page keeps its post.
    addPost(copy, '2026-12-20', 'middle');
    commit(copy, '2026-12-30');
    assert.deepEqual(buildAndRead(copy), {
      posts: [
        shown('2026-12-28', 'newer'),
        shown('2026-12-20', 'middle'),
        shown('2026-12-10', 'older'),
      ],
      filterButtons: ['All (3)', 'Posts (3)', 'Articles (0)'],
      emptyNotice: false,
      navigations: ['Writing 3', 'Writing 3'],
      sectionCard: 'Writing 3 Short posts and longer articles',
      latestPosts: [shown('2026-12-28', 'newer')],
      updated: ['2026-12-30'],
    });

    // The latest takes the place of the one before, with the same dates 14 hours ahead and 11 behind.
    addPost(copy, '2026-12-31', 'latest');
    commit(copy, '2027-01-02');
    for (const timeZone of ['Pacific/Kiritimati', 'Pacific/Pago_Pago']) {
      assert.deepEqual(
        buildAndRead(copy, timeZone),
        {
          posts: [
            shown('2026-12-31', 'latest'),
            shown('2026-12-28', 'newer'),
            shown('2026-12-20', 'middle'),
            shown('2026-12-10', 'older'),
          ],
          filterButtons: ['All (4)', 'Posts (4)', 'Articles (0)'],
          emptyNotice: false,
          navigations: ['Writing 4', 'Writing 4'],
          sectionCard: 'Writing 4 Short posts and longer articles',
          latestPosts: [shown('2026-12-31', 'latest')],
          updated: ['2027-01-02'],
        },
        `built in ${timeZone}`,
      );
    }
  });
});

test('P9 C10: with a post added, the tests that stand before publishing pass with nothing else touched', () => {
  withEmptySite((copy) => {
    addPost(copy, '2026-12-28', 'first');
    commit(copy, '2026-12-29');
    // A test finds the site from its own file, so the copy needs the tests too. This file would run itself.
    const tests = join(copy, 'tests');
    const original = new URL('../', import.meta.url);
    rmSync(tests);
    cpSync(original, tests, { recursive: true });
    rmSync(join(tests, 'integration/added-post.test.ts'));

    // Node marks the process of a test, and with that mark a run inside it reports nothing.
    const { NODE_TEST_CONTEXT: _, ...env } = process.env;
    const { status, stdout } = spawnSync('npm run build && npm test', {
      cwd: copy,
      encoding: 'utf8',
      shell: true,
      env,
    });
    const failed = [
      ...stdout.matchAll(
        /^\s*(?:✖(?! failing tests:)|not ok \d+ -) (.*?)(?: \([\d.]+ms\))?$/gm,
      ),
    ];
    assert.deepEqual([...new Set(failed.map(([, name]) => name))], []);
    assert.equal(status, 0, stdout);
  });
});
