// Draws public/favicon.ico and public/apple-touch-icon.png from public/favicon.svg.
// Run by hand when that drawing changes; it needs Chrome:
//   node scripts/draw-icons.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const pathOf = (path: string) =>
  fileURLToPath(new URL(`../${path}`, import.meta.url));

const drawing = readFileSync(pathOf('public/favicon.svg'), 'utf8');

const browser = await chromium.launch({ channel: 'chrome' });
const tab = await browser.newPage();

async function drawPng(size: number, extraStyle = ''): Promise<Buffer> {
  await tab.setViewportSize({ width: size, height: size });
  await tab.setContent(
    `<!doctype html><style>body { margin: 0 } svg { display: block } ${extraStyle}</style>${drawing}`,
  );
  return tab.screenshot({ omitBackground: true });
}

/** An .ico file that holds one PNG. */
function wrapInIco(png: Buffer, size: number): Buffer {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2); // Type: icon.
  header.writeUInt16LE(1, 4); // How many images.
  header.writeUInt8(size, 6);
  header.writeUInt8(size, 7);
  header.writeUInt16LE(1, 10); // Colour planes.
  header.writeUInt16LE(32, 12); // Bits per pixel.
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(header.length, 18); // Where the image starts.
  return Buffer.concat([header, png]);
}

writeFileSync(pathOf('public/favicon.ico'), wrapInIco(await drawPng(32), 32));
// The phone rounds the corners itself, and would paint transparent ones black.
writeFileSync(
  pathOf('public/apple-touch-icon.png'),
  await drawPng(180, 'rect { rx: 0 }'),
);
await browser.close();
