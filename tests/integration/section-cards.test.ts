import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('P7 C1: each section card of the home page carries beside its name the arrow of a link, which is not read aloud', () => {
  const html = readFileSync(
    new URL('../../dist/index.html', import.meta.url),
    'utf8',
  );
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  // The first line of a card, where its name is.
  const nameLines = ['/projects', '/writing'].map(
    (href) =>
      main.match(
        new RegExp(
          `<a\\b[^>]*href="${href}"[^>]*>\\s*<p\\b[^>]*>(.*?)</p>`,
          's',
        ),
      )?.[1],
  );
  const shown = nameLines.map((line) =>
    line
      ?.replace(/<span\b[^>]*aria-hidden="true"[^>]*>(.*?)<\/span>/gs, ' [$1]')
      .replace(/\s+/g, ' ')
      .trim(),
  );
  // In brackets, what a screen reader skips.
  assert.deepEqual(shown, ['Projects [→]', 'Writing [→]']);
});
