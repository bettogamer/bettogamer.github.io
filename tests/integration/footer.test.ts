import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('P7 C8: the email of the footer breaks first after its @ when it does not fit, on the four pages', () => {
  const shown = ['', 'projects/', 'writing/', 'cv/'].map((page) => {
    const html = readFileSync(
      new URL(`../../dist/${page}index.html`, import.meta.url),
      'utf8',
    );
    const footer = html.slice(html.indexOf('<footer'));
    return footer
      .match(
        /<a\b[^>]*href="mailto:betto\.gomez@icloud\.com"[^>]*>(.*?)<\/a>/s,
      )?.[1]
      ?.replace(/<wbr\s*\/?>/g, '|')
      .replace(/<[^>]*>/g, '')
      .trim();
  });
  // The bar is where the browser may break the line.
  assert.deepEqual(shown, [
    'betto.gomez@|icloud.com',
    'betto.gomez@|icloud.com',
    'betto.gomez@|icloud.com',
    'betto.gomez@|icloud.com',
  ]);
});
