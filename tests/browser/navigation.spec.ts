import { expect, test } from '@playwright/test';

test('P2 C1, C2, C3, C6, P3 C5, P5 C6: a visitor goes to the projects page and back with the header, and ends at the footer', async ({
  page,
}, { project }) => {
  // In a short window the page has to scroll, so a header that covers the title shows.
  const { width } = project.use.viewport!;
  await page.setViewportSize({ width, height: 400 });
  await page.goto('/');

  const header = page.getByRole('banner');
  // On the phone the menu is hidden until its button opens it.
  const navigation = header.getByRole('navigation', { name: 'Main' });
  const menuButton = header.getByRole('button', { name: 'Open menu' });
  const isPhone = project.name === 'phone';

  if (isPhone) {
    await expect(navigation).toBeHidden();
    await menuButton.click();
  }
  await expect(navigation.getByRole('link')).toHaveText(
    isPhone
      ? ['Home', 'Projects 6', 'Writing 2', 'CV', /^LinkedIn/]
      : ['Home', 'Projects 6', 'Writing 2', 'CV'],
  );
  await expect(navigation.getByRole('link', { name: 'Home' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await expect(header.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/c-alberto-gomez/',
  );

  const expectMenuClosed = async () => {
    if (!isPhone) return;
    await expect(navigation).toBeHidden();
    await expect(menuButton).toBeVisible();
  };

  await navigation.getByRole('link', { name: 'Projects' }).press('Enter');
  await expect(page).toHaveURL(/\/projects\/?$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Projects');
  await expectMenuClosed();
  // The computer and the phone each have their own list of links, one of them hidden.
  await expect(header.locator('nav [aria-current="page"]')).toHaveText([
    'Projects 6',
    'Projects 6',
  ]);

  await header.getByRole('link', { name: 'Carlos Gomez' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

  const footer = page.getByRole('contentinfo');
  await footer.scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  const headerBox = (await header.boundingBox())!;
  expect(headerBox.y, 'top of the header after scrolling').toBe(0);
  await expect(footer).toMatchAriaSnapshot(`
    - contentinfo:
      - paragraph: Carlos Gomez
      - paragraph: I build developer tools for coding with AI agents, and libraries for World of Warcraft addons.
      - navigation "Site":
        - heading "Site" [level=2]
        - list:
          - listitem:
            - link "Home":
              - /url: /
          - listitem:
            - link "Projects":
              - /url: /projects
          - listitem:
            - link "Writing":
              - /url: /writing
          - listitem:
            - link "CV":
              - /url: /cv
      - heading "Contact" [level=2]
      - list:
        - listitem:
          - link "betto.gomez@icloud.com":
            - /url: mailto:betto.gomez@icloud.com
        - listitem:
          - link "LinkedIn":
            - /url: https://www.linkedin.com/in/c-alberto-gomez/
        - listitem:
          - link "GitHub":
            - /url: https://github.com/bettogamer
      - paragraph: © ${new Date().getFullYear()} Carlos Gomez
  `);
});

test('P2 C2: with the phone menu open, the keyboard never leaves the focus behind the header', async ({
  page,
}, { project }) => {
  test.skip(project.name !== 'phone', 'the menu only exists on the phone');
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto('/');
  const header = page.getByRole('banner');
  await header.getByRole('button', { name: 'Open menu' }).click();

  // Down to the last link of the footer, then back up to the last link of the content.
  const lastLink = page
    .getByRole('contentinfo')
    .getByRole('link', { name: 'GitHub' });
  await lastLink.focus();
  const contentLink = page
    .getByRole('main')
    .getByRole('link', { name: 'https://example.com/sample-post' });
  const isFocused = () =>
    contentLink.evaluate((element) => element === document.activeElement);
  for (let i = 0; i < 7 && !(await isFocused()); i++) {
    await page.keyboard.press('Shift+Tab');
  }
  await expect(contentLink).toBeFocused();

  const headerBox = (await header.boundingBox())!;
  const linkBox = (await contentLink.boundingBox())!;
  expect(linkBox.y, 'top of the focused link').toBeGreaterThanOrEqual(
    headerBox.y + headerBox.height,
  );
});

test('N1: Tab never leaves the focus outline of a link outside the window', async ({
  page,
}, { project }) => {
  // The outline is 2 px wide, 2 px away from the link.
  const outline = 4;
  const { width, height } = project.use.viewport!;
  // Which links the edge of the window cuts depends on its height.
  for (const windowHeight of [height, 664, 400]) {
    await page.setViewportSize({ width, height: windowHeight });
    await page.goto('/');
    const headerBox = (await page.getByRole('banner').boundingBox())!;
    const links = await page.locator('main a, footer a').all();
    expect(links.length, 'links of the content').toBeGreaterThan(0);

    // A click on the title makes Tab continue from there, past the links of the header.
    await page.getByRole('heading', { level: 1 }).click();
    for (const link of links) {
      await page.keyboard.press('Tab');
      await expect(link).toBeFocused();
      const box = (await link.boundingBox())!;
      const name = `${await link.getAttribute('href')} at ${windowHeight} px`;
      expect
        .soft(box.y - outline, `top of the outline of ${name}`)
        .toBeGreaterThanOrEqual(headerBox.y + headerBox.height);
      expect
        .soft(box.y + box.height + outline, `bottom of the outline of ${name}`)
        .toBeLessThanOrEqual(windowHeight);
    }
  }
});

test('the menu button stays inside a 320 px window when the text is twice as large', async ({
  page,
}, { project }) => {
  test.skip(project.name !== 'phone', 'the menu only exists on the phone');
  await page.setViewportSize({ width: 320, height: 664 });
  await page.goto('/');
  await page.addStyleTag({ content: 'html { font-size: 200% }' });

  const header = page.getByRole('banner');
  const button = header.getByRole('button', { name: 'Open menu' });
  const buttonBox = (await button.boundingBox())!;
  expect(
    buttonBox.x + buttonBox.width,
    'right edge of the button',
  ).toBeLessThanOrEqual(320);
  // The name gives up the room, without going under the button.
  const nameRight = await header
    .getByRole('link', { name: 'Carlos Gomez' })
    .evaluate((link) => {
      const text = document.createRange();
      text.selectNodeContents(link);
      return text.getBoundingClientRect().right;
    });
  expect(nameRight, 'right edge of the name').toBeLessThanOrEqual(buttonBox.x);
  const headerBox = (await header.boundingBox())!;
  const nameBox = (await header
    .getByRole('link', { name: 'Carlos Gomez' })
    .boundingBox())!;
  expect(nameBox.y, 'top of the name').toBeGreaterThanOrEqual(headerBox.y);
  expect(nameBox.y + nameBox.height, 'bottom of the name').toBeLessThanOrEqual(
    headerBox.y + headerBox.height,
  );
});

test('the footer stays inside a 768 px window when the text is twice as large', async ({
  page,
}, { project }) => {
  test.skip(project.name !== 'desktop', 'one window size is enough');
  // The narrowest window where the footer has three columns.
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto('/');
  await page.addStyleTag({ content: 'html { font-size: 200% }' });

  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
    'width of the page',
  ).toBeLessThanOrEqual(768);
});

test('N9: every text of the header and the footer grows with the text size of the visitor', async ({
  page,
}) => {
  await page.goto('/');
  const readSizes = () =>
    page
      .locator('header :is(a, span), footer :is(a, p, h2)')
      .evaluateAll((elements) =>
        elements.map((element) => ({
          text: element.textContent.trim(),
          size: parseFloat(getComputedStyle(element).fontSize),
        })),
      );
  const before = await readSizes();
  await page.addStyleTag({ content: 'html { font-size: 200% }' });
  expect(await readSizes()).toEqual(
    before.map(({ text, size }) => ({ text, size: size * 2 })),
  );
});
