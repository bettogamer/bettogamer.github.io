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
// A range of years, such as 2010 – 2026, is not a phone number, nor is a full date, such as 2026-12-25.
// Nor are 16 digits together, one more than the longest phone: the address of a LinkedIn post carries 19.
const phoneNumber =
  /(?<!\w)(?!(?:19|20)\d\d\s*[-–]\s*(?:19|20)\d\d(?!\w))(?!(?:19|20)\d\d-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])(?!\w))(?!\d{16})\d(?:[\s().\-–/]*\d){6,}(?!\w)|\btel:/i;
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

const publicSite = 'https://bettogamer.github.io/';
const published = globSync('**/*', { cwd: dist }).map((name) =>
  name.replaceAll('\\', '/'),
);

// What one page declares in its head. A test names the page in its message, so a new page that
// comes without one of these says which it is.
const declarations = pages.map(({ name, html }) => {
  const head = html.slice(0, html.indexOf('</head>'));
  const only = (what: string, pattern: RegExp): string => {
    const values = [...head.matchAll(pattern)].map(([, value]) => value);
    assert.equal(values.length, 1, `${name} declares one ${what}`);
    return decodeEntities(values[0]).trim();
  };
  return {
    name,
    address:
      publicSite +
      name.replaceAll('\\', '/').replace(/(?<![^/])index\.html$/, ''),
    title: () => only('title', /<title>([^<]*)<\/title>/g),
    description: () =>
      only('description', /<meta name="description" content="([^"]*)"/g),
    canonical: () =>
      only('canonical address', /<link rel="canonical" href="([^"]*)"/g),
    shareImage: () =>
      only('image to share', /<meta property="og:image" content="([^"]*)"/g),
    structuredData: () =>
      [
        ...html.matchAll(
          /<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs,
        ),
      ].map(([, json]) => json),
  };
});

// The characters that Astro escapes, so that a length counts what a person reads.
function decodeEntities(text: string): string {
  const named: Record<string, string> = { lt: '<', gt: '>', quot: '"' };
  return text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(lt|gt|quot);/g, (_, entity) => named[entity])
    .replaceAll('&amp;', '&');
}

function repeated(values: string[]): string[] {
  return values.filter((value, index) => values.indexOf(value) !== index);
}

function hasContact(text: string): boolean {
  return phoneNumber.test(text) || text.match(emailAddress) !== null;
}

test('P6 C7: every page has a title and a description of its own, the description of 70 to 160 characters', () => {
  assert.ok(pages.length > 0, 'the build generated pages');
  for (const { name, title, description } of declarations) {
    assert.notEqual(title(), '', `${name} has a title`);
    const { length } = [...description()];
    assert.ok(
      length >= 70 && length <= 160,
      `the description of ${name} has 70 to 160 characters, not ${length}`,
    );
  }
  assert.deepEqual(repeated(declarations.map(({ title }) => title())), []);
  assert.deepEqual(
    repeated(declarations.map(({ description }) => description())),
    [],
  );
});

test('P6 C7: the canonical address of every page is its own, public and with the final slash', () => {
  for (const { name, address, canonical } of declarations) {
    assert.equal(canonical(), address, `the canonical address of ${name}`);
    assert.ok(address.endsWith('/'), `${name} is served with a final slash`);
  }
});

test('P6 C7: the image to share of every page is published and measures 1200 × 630 px', () => {
  for (const { name, shareImage } of declarations) {
    const image = shareImage();
    assert.ok(image.startsWith(publicSite), `${name} shares a public address`);
    const file = image.slice(publicSite.length);
    assert.ok(published.includes(file), `${name} shares a file that exists`);
    const bytes = readFileSync(dist + file);
    assert.equal(bytes.toString('latin1', 1, 4), 'PNG', `${file} is a PNG`);
    // A PNG starts with its width and its height, at bytes 16 and 20.
    assert.deepEqual(
      [bytes.readUInt32BE(16), bytes.readUInt32BE(20)],
      [1200, 630],
      `the size of ${file}`,
    );
  }
});

test('P6 C7: the structured data of every page can be read and has no email or phone', () => {
  for (const { name, structuredData } of declarations) {
    const blocks = structuredData();
    assert.ok(blocks.length > 0, `${name} has structured data`);
    for (const block of blocks) {
      const data = JSON.parse(block);
      assert.equal(data['@context'], 'https://schema.org', name);
      // Written again from what was read, so that an escaped "@" does not hide.
      assert.ok(!hasContact(JSON.stringify(data)), `${name} gives no contact`);
    }
  }
});

test('P6 C7: the sitemap lists every generated page and nothing else', () => {
  const addresses = (file: string): string[] => {
    assert.ok(published.includes(file), `the build published ${file}`);
    const xml = readFileSync(dist + file, 'utf8');
    return [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map(([, address]) =>
      decodeEntities(address),
    );
  };
  const listed = addresses('sitemap-index.xml').flatMap((map) => {
    assert.ok(map.startsWith(publicSite), `${map} is a public address`);
    return addresses(map.slice(publicSite.length));
  });
  assert.deepEqual(
    listed.sort(),
    declarations.map(({ address }) => address).sort(),
  );
});

test('P6 C7: robots.txt gives the public address of a sitemap that is published', () => {
  assert.ok(published.includes('robots.txt'), 'the build published robots.txt');
  const robots = readFileSync(dist + 'robots.txt', 'utf8');
  const maps = [...robots.matchAll(/^Sitemap:[ \t]*(\S*)/gim)].map(
    ([, address]) => address,
  );
  assert.ok(maps.length > 0, 'robots.txt has a Sitemap line');
  for (const map of maps) {
    assert.ok(map.startsWith(publicSite), `${map} is a public address`);
    const file = map.slice(publicSite.length);
    assert.ok(published.includes(file), `the build published ${file}`);
    assert.match(
      readFileSync(dist + file, 'utf8'),
      /<(?:sitemapindex|urlset)\b/,
      `${file} is a sitemap`,
    );
  }
});

test('P6 C7: neither robots.txt, the sitemap nor the icons contain an email or a phone', () => {
  // They are the files at the root that are not a page: a new one is checked without naming it here.
  const files = published.filter((name) => /^[^/]+\.(?!html$)\w+$/.test(name));
  for (const file of [
    'robots.txt',
    'sitemap-index.xml',
    'favicon.svg',
    'favicon.ico',
    'apple-touch-icon.png',
  ]) {
    assert.ok(files.includes(file), `the build published ${file}`);
  }
  // Only the names of the files: the log of the checks is public.
  const withContact = files.filter((file) => {
    const text = readFileSync(dist + file, 'utf8');
    // The outline of a drawing is a run of numbers that looks like a phone.
    return hasContact(text.replace(/\sd="[^"]*"/g, ''));
  });
  assert.deepEqual(withContact, []);
});
