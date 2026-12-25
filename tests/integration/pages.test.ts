import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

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

// The text of every page, and the address of every link, which the text does not show.
async function readPdf(path: string): Promise<string> {
  const loading = getDocument({ data: new Uint8Array(readFileSync(path)) });
  const pdf = await loading.promise;
  const parts: string[] = [];
  for (let number = 1; number <= pdf.numPages; number++) {
    const page = await pdf.getPage(number);
    const { items } = await page.getTextContent();
    parts.push(
      items
        .map((item) =>
          'str' in item ? item.str + (item.hasEOL ? '\n' : '') : '',
        )
        .join(''),
    );
    for (const { url, unsafeUrl } of await page.getAnnotations()) {
      parts.push(unsafeUrl ?? url ?? '');
    }
  }
  await loading.destroy();
  return parts.join('\n');
}

test('C8: the published PDF contains no phone number and no tel: link', async () => {
  const resume = 'cv/Carlos-Gomez-Senior-Mobile-Engineer-Resume.pdf';
  assert.ok(existsSync(dist + resume), `the build published ${resume}`);
  // A PDF whose text cannot be read would pass without having been checked.
  const text = await readPdf(dist + resume);
  assert.ok(text.includes('betto.gomez@icloud.com'), 'its text is readable');
  const withPhone: string[] = [];
  for (const name of globSync('**/*.pdf', { cwd: dist })) {
    if (phoneNumber.test(await readPdf(dist + name))) withPhone.push(name);
  }
  // Only the names of the files: the log of the checks is public.
  assert.deepEqual(withPhone, []);
});

test('C2: the published PDF names Pronóstico Mundial 2026 without linking to it', async () => {
  const text = await readPdf(
    dist + 'cv/Carlos-Gomez-Senior-Mobile-Engineer-Resume.pdf',
  );
  assert.ok(text.includes('Pronóstico Mundial 2026'), 'it names the project');
  // Its address answers 404 (D31).
  assert.ok(
    !text.includes('pronostico-mundial-2026.vercel.app'),
    'it does not link to pronostico-mundial-2026.vercel.app',
  );
});
