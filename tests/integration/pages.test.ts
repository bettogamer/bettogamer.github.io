import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const pages = globSync('**/*.html', { cwd: dist }).map((name) => ({
  name,
  html: readFileSync(dist + name, 'utf8'),
}));

// Seven digits or more, together or split by the usual separators, or a tel: link.
// A range of years, such as 2010 – 2026, is not a phone number.
const phoneNumber =
  /(?<!\w)(?!(?:19|20)\d\d\s*[-–]\s*(?:19|20)\d\d(?!\w))\d(?:[\s().\-–/]*\d){6,}(?!\w)|\btel:/i;
const emailAddress = /[\w.+-]+(?:@|%40|&#64;|&#x40;)[\w-]+(?:\.[\w-]+)+/gi;

test('C5: no generated page contains a phone number', () => {
  assert.ok(pages.length > 0, 'the build generated pages');
  // Only the names of the pages: the log of the checks is public.
  const withPhone = pages.filter(({ html }) => phoneNumber.test(html));
  assert.deepEqual(
    withPhone.map(({ name }) => name),
    [],
  );
});

test('C5: the only email in the generated pages is betto.gomez@icloud.com', () => {
  const emails = pages.flatMap(({ html }) => html.match(emailAddress) ?? []);
  assert.deepEqual([...new Set(emails)], ['betto.gomez@icloud.com']);
});
