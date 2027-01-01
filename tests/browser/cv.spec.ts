import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

test('P4 C7, C1, C6, C2: a recruiter opens the CV from the home page and from the header, goes down to a section and downloads the PDF', async ({
  page,
}, { project }) => {
  // In a short window the page has to scroll, so a header that covers the title shows.
  const { width } = project.use.viewport!;
  await page.setViewportSize({ width, height: 400 });
  await page.goto('/');

  const main = page.getByRole('main');
  const header = page.getByRole('banner');
  const navigation = header.getByRole('navigation', { name: 'Main' });
  const isPhone = project.name === 'phone';
  const chooseInHeader = async (name: string) => {
    if (isPhone)
      await header.getByRole('button', { name: 'Open menu' }).click();
    await navigation.getByRole('link', { name, exact: true }).click();
  };
  const expectCvPage = async () => {
    await expect(page).toHaveURL(/\/cv\/?$/);
    await expect(page).toHaveTitle('CV · Carlos Gomez');
    await expect(main.getByRole('heading', { level: 1 })).toHaveText(
      'Curriculum vitae',
    );
    // The computer and the phone each have their own list of links, one of them hidden.
    await expect(header.locator('nav [aria-current="page"]')).toHaveText([
      'CV',
      'CV',
    ]);
    if (isPhone) await expect(navigation).toBeHidden();
  };

  await main.getByRole('link', { name: 'View CV' }).click();
  await expectCvPage();

  await chooseInHeader('Projects 6');
  await expect(page).toHaveURL(/\/projects\/?$/);
  await chooseInHeader('CV');
  await expectCvPage();

  await main.getByRole('link', { name: 'Experience', exact: true }).click();
  await expect(page).toHaveURL(/\/cv\/?#experience$/);
  const title = main.getByRole('heading', { name: 'Experience', exact: true });
  await expect(title).toBeInViewport({ ratio: 1 });
  const headerBox = (await header.boundingBox())!;
  const titleBox = (await title.boundingBox())!;
  expect(titleBox.y, 'top of the Experience title').toBeGreaterThanOrEqual(
    headerBox.y + headerBox.height,
  );

  const downloading = page.waitForEvent('download');
  await main.getByRole('link', { name: 'Download PDF' }).press('Enter');
  const download = await downloading;
  expect(download.suggestedFilename()).toBe(
    'Carlos-Gomez-Senior-Mobile-Engineer-Resume.pdf',
  );
  await expect(page).toHaveURL(/\/cv\/?#experience$/);

  // The short CV: two letter pages, 612 × 792 points each.
  const loading = getDocument({
    data: new Uint8Array(await readFile(await download.path())),
  });
  const pdf = await loading.promise;
  expect(pdf.numPages, 'pages of the PDF').toBe(2);
  for (const number of [1, 2]) {
    const { view } = await pdf.getPage(number);
    expect(view, `size of page ${number}`).toEqual([0, 0, 612, 792]);
  }
  await loading.destroy();
});

test('nothing on the CV page goes past the right edge when the text is twice as large', async ({
  page,
}) => {
  await page.goto('/cv');
  await page.addStyleTag({ content: 'html { font-size: 200% }' });

  const pageWidth = await page.evaluate(
    () => document.documentElement.scrollWidth,
  );
  expect(pageWidth, 'width of the page').toBeLessThanOrEqual(
    page.viewportSize()!.width,
  );
});

test('the title of the CV page breaks only at a syllable, also at 320 px with the text twice as large', async ({
  page,
}, { project }) => {
  test.skip(project.name !== 'phone', 'a width that only phones have');
  await page.setViewportSize({ width: 320, height: 664 });
  await page.goto('/cv');
  await page.addStyleTag({ content: 'html { font-size: 200% }' });

  // Without the last resort of breaking anywhere, the optional hyphens have to be enough.
  const fits = await page
    .getByRole('heading', { level: 1 })
    .evaluate((title) => {
      title.style.overflowWrap = 'normal';
      return title.scrollWidth <= title.clientWidth;
    });
  expect(fits, 'the title fits with its optional hyphens').toBe(true);
});
