import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { stripVTControlCharacters } from 'node:util';
import { withSiteCopy } from './site-copy.ts';

const postFile = 'src/content/posts/broken-post.md';

/** Builds the site with that one post, and returns how the build ended, what it printed and whether it wrote `/writing`. */
function buildWithPost(content: string) {
  return withSiteCopy((copy) => {
    mkdirSync(join(copy, 'src/content/posts'), { recursive: true });
    writeFileSync(join(copy, postFile), content);
    const { status, stdout, stderr } = spawnSync('npm run build', {
      cwd: copy,
      encoding: 'utf8',
      shell: true,
    });
    return {
      status,
      output: stripVTControlCharacters(stdout + stderr),
      published: existsSync(join(copy, 'dist/writing/index.html')),
    };
  });
}

const date = "date: '2026-12-28'";
const network = 'network: LinkedIn';
const url = 'url: https://www.linkedin.com/posts/broken-post';
const text = 'The text of a post that only this test has.';

const post = (fields: string[], body = text) =>
  ['---', ...fields, '---', '', body, ''].join('\n');

// Astro starts a line of its message with the field that fails.
const brokenPosts = [
  { fault: 'no date', content: post([network, url]), says: /^\s*date\b/m },
  { fault: 'no network', content: post([date, url]), says: /^\s*network\b/m },
  { fault: 'no link', content: post([date, network]), says: /^\s*url\b/m },
  {
    fault: 'no text',
    content: post([date, network, url], ' \n'),
    says: /has no text/,
  },
  {
    fault: 'a date that is not a real day',
    content: post(["date: '2027-02-30'", network, url]),
    says: /^\s*date\b/m,
  },
  {
    fault: 'the same date without quotes',
    content: post(['date: 2027-02-30', network, url]),
    says: /^\s*date\b/m,
  },
  {
    fault: 'a network that is not LinkedIn',
    content: post([date, 'network: X', url]),
    says: /^\s*network\b/m,
  },
  {
    fault: 'an http:// link',
    content: post([date, network, 'url: http://www.linkedin.com/posts/x']),
    says: /^\s*url\b.*https:\/\//m,
  },
  {
    fault: 'a link without its two slashes',
    content: post([date, network, 'url: https:www.linkedin.com/posts/x']),
    says: /^\s*url\b.*https:\/\//m,
  },
  {
    fault: 'a link that is not an address',
    content: post([date, network, 'url: linkedin.com/posts/x']),
    says: /^\s*url\b.*https:\/\//m,
  },
];

for (const { fault, content, says } of brokenPosts) {
  test(`P9 C11: a post with ${fault} stops the build, which names its file and the fault`, () => {
    const { status, output, published } = buildWithPost(content);
    assert.notEqual(status, 0, 'the build stops');
    assert.equal(published, false, 'nothing is published');
    assert.ok(output.includes(postFile), `it names the file:\n${output}`);
    assert.match(output, says);
  });
}

test('P9 C11: the same post with nothing wrong is published', () => {
  const { status, output, published } = buildWithPost(
    post([date, network, url]),
  );
  assert.equal(status, 0, output);
  assert.equal(published, true);
});
