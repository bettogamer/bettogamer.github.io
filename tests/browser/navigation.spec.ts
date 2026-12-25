import { expect, test, type Locator, type Page } from '@playwright/test';

// The outline is painted 2 px away from the link and is 2 px wide.
const outline = 4;

// The link has the focus, and neither the header nor the window cuts it or its outline.
async function expectSeen(page: Page, link: Locator) {
  await expect(link).toBeFocused();
  const { width, height } = page.viewportSize()!;
  const headerBox = (await page.getByRole('banner').boundingBox())!;
  const box = (await link.boundingBox())!;
  const where = `${await link.innerText()} at ${width}x${height}`;
  expect
    .soft(box.y - outline, `top of ${where}`)
    .toBeGreaterThanOrEqual(headerBox.y + headerBox.height);
  expect
    .soft(box.y + box.height + outline, `bottom of ${where}`)
    .toBeLessThanOrEqual(height);
}

// The text size a visitor sets in the browser: 16 px unless it is changed.
async function setTextSize(page: Page, size: number) {
  const session = await page.context().newCDPSession(page);
  await session.send('Page.setFontSizes', { fontSizes: { standard: size } });
  await expect(page.locator('html')).toHaveCSS('font-size', `${size}px`);
}

test('C1, C2, C3: a visitor goes to Contact and back to the top from the header', async ({
  page,
  viewport,
}, { project }) => {
  const onPhone = project.name === 'phone';
  // Short: in a tall window the title is in view before any click.
  await page.setViewportSize({ width: viewport!.width, height: 500 });
  await page.goto('/');

  const header = page.getByRole('banner');
  const title = page.getByRole('heading', { name: 'Contact', exact: true });
  const openMenu = header.getByRole('button', { name: 'Open menu' });
  const closeMenu = header.getByRole('button', { name: 'Close menu' });
  const link = (name: string) =>
    header.getByRole('link', { name, exact: true });

  async function follow(name: string) {
    if (onPhone) {
      await expect(link(name)).toBeHidden();
      await openMenu.click();
    }
    await link(name).click();
    if (onPhone) await expect(link(name)).toBeHidden();
  }

  await expect(title).not.toBeInViewport();

  await follow('Contact');
  await expect(title).toBeInViewport({ ratio: 1 });
  const headerBox = (await header.boundingBox())!;
  const titleBox = (await title.boundingBox())!;
  expect(headerBox.y, 'top of the header').toBe(0);
  expect(titleBox.y, 'top of the title').toBeGreaterThanOrEqual(
    headerBox.height,
  );

  await follow('Home');
  // From /#contact this loads the page again: wait for it, and for its script.
  await expect(page).toHaveURL('/');
  await page.waitForLoadState();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(title).not.toBeInViewport();

  if (onPhone) {
    await openMenu.click();
    await expect(closeMenu).toHaveAttribute('aria-expanded', 'true');
    // Into the menu, so that the focus has somewhere to return from.
    await page.keyboard.press('Tab');
    await expect(link('Home')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(link('Home')).toBeHidden();
    await expect(openMenu).toBeFocused();
    await expect(openMenu).toHaveAttribute('aria-expanded', 'false');
  }
});

test('C2: the link with the focus is seen whole, with its outline, also with the menu open', async ({
  page,
  viewport,
}, { project }) => {
  test.skip(project.name !== 'phone', 'the menu is only on narrow windows');
  // The second size is a narrow window on a computer, low enough to hide two cards.
  for (const size of [viewport!, { width: 720, height: 450 }]) {
    await page.setViewportSize(size);
    await page.goto('/');
    const header = page.getByRole('banner');
    const main = page.getByRole('main');
    const footer = page.getByRole('contentinfo');
    const email = main.getByRole('link', { name: 'Email' });
    const linkedIn = main.getByRole('link', { name: 'LinkedIn' });
    const gitHub = main.getByRole('link', { name: 'GitHub' });

    await header.getByRole('button', { name: 'Open menu' }).focus();
    await page.keyboard.press('Enter');
    // Home, Contact and LinkedIn of the menu.
    for (let i = 0; i < 3; i++) await page.keyboard.press('Tab');
    for (const card of [email, linkedIn, gitHub]) {
      await page.keyboard.press('Tab');
      await expectSeen(page, card);
    }

    await footer.getByRole('link').last().focus();
    for (let i = 0; i < 3; i++) await page.keyboard.press('Shift+Tab');
    for (const card of [gitHub, linkedIn, email]) {
      await page.keyboard.press('Shift+Tab');
      await expectSeen(page, card);
    }
  }
});

test('C2: going back with the keyboard, each contact card is seen whole, with its outline', async ({
  page,
}, { project }) => {
  const sizes =
    project.name === 'phone'
      ? [500, 560, 664, 760].map((height) => ({ width: 390, height }))
      : [{ width: 1440, height: 400 }];

  for (const size of sizes) {
    await page.setViewportSize(size);
    await page.goto('/');
    await page.getByRole('contentinfo').getByRole('link').first().focus();
    for (const name of ['GitHub', 'LinkedIn', 'Email']) {
      await page.keyboard.press('Shift+Tab');
      await expectSeen(
        page,
        page.getByRole('main').getByRole('link', { name }),
      );
    }
  }
});

test('C2: going back with the keyboard from the cards to the header does not move the page', async ({
  page,
  viewport,
}, { project }) => {
  await page.setViewportSize({ width: viewport!.width, height: 400 });
  await page.goto('/');
  const header = page.getByRole('banner');
  const link = (name: string) =>
    header.getByRole('link', { name, exact: true });
  const identity = header.getByRole('link', { name: 'Carlos Gomez' });
  const controls =
    project.name === 'phone'
      ? [header.getByRole('button', { name: 'Open menu' }), identity]
      : [link('LinkedIn'), link('Contact'), link('Home'), identity];
  const scrollY = () => page.evaluate(() => window.scrollY);

  await page.getByRole('main').getByRole('link', { name: 'Email' }).focus();
  const before = await scrollY();
  expect(before, 'the page is scrolled at the cards').toBeGreaterThan(0);
  for (const control of controls) {
    await page.keyboard.press('Shift+Tab');
    await expect(control).toBeFocused();
    expect(await scrollY(), 'scroll of the page').toBe(before);
  }
});

test('C2: Contact of the footer leaves its title uncovered also with the menu open', async ({
  page,
}, { project }) => {
  test.skip(project.name !== 'phone', 'the menu is only on narrow windows');
  for (const size of [
    { width: 390, height: 844 },
    { width: 390, height: 664 },
    { width: 820, height: 700 },
  ]) {
    await page.setViewportSize(size);
    await page.goto('/');
    const header = page.getByRole('banner');
    const title = page.getByRole('heading', { name: 'Contact', exact: true });
    await header.getByRole('button', { name: 'Open menu' }).click();
    await page
      .getByRole('contentinfo')
      .getByRole('link', { name: 'Contact' })
      .click();
    await expect(page).toHaveURL('/#contact');

    const where = `at ${size.width}x${size.height}`;
    const headerBox = (await header.boundingBox())!;
    const titleBox = (await title.boundingBox())!;
    expect
      .soft(titleBox.y, `top of the title ${where}`)
      .toBeGreaterThanOrEqual(headerBox.y + headerBox.height);
    await expect.soft(title).toBeInViewport({ ratio: 1 });
    await expect
      .soft(header.getByRole('button', { name: 'Open menu' }))
      .toHaveAttribute('aria-expanded', 'false');
  }
});

test('C2: with larger text in the browser, going back with the keyboard shows each card whole', async ({
  page,
}, { project }) => {
  test.skip(project.name !== 'phone', 'the cards are stacked on a phone');
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto('/');
  for (const textSize of [20, 24]) {
    await setTextSize(page, textSize);
    for (const menu of ['closed', 'open']) {
      await page.reload();
      if (menu === 'open')
        await page.getByRole('button', { name: 'Open menu' }).click();
      await page.getByRole('contentinfo').getByRole('link').first().focus();
      for (const name of ['GitHub', 'LinkedIn', 'Email']) {
        await page.keyboard.press('Shift+Tab');
        await test.step(`text at ${textSize} px, menu ${menu}`, () =>
          expectSeen(page, page.getByRole('main').getByRole('link', { name })));
      }
    }
  }
});

test('C7: with larger text in the browser, nothing scrolls sideways', async ({
  page,
}) => {
  await page.goto('/');
  for (const textSize of [20, 24]) {
    await setTextSize(page, textSize);
    const sidewaysScroll = await page.evaluate(() => {
      const { scrollWidth, clientWidth } = document.documentElement;
      return scrollWidth - clientWidth;
    });
    expect
      .soft(sidewaysScroll, `sideways scroll with text at ${textSize} px`)
      .toBe(0);
  }
});
