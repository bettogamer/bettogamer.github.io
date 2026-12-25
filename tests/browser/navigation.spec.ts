import { expect, test, type Locator } from '@playwright/test';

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

  // Not `locator.click()`: on the sticky header it scrolls the page to the top.
  async function click(target: Locator) {
    await expect(target).toBeVisible();
    const box = (await target.boundingBox())!;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  }

  async function follow(name: string) {
    if (onPhone) {
      await expect(link(name)).toBeHidden();
      await click(openMenu);
    }
    await click(link(name));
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
    await click(openMenu);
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
  // The outline is painted 2 px away from the link and is 2 px wide.
  const outline = 4;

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

    async function expectSeen(link: Locator) {
      await expect(link).toBeFocused();
      const headerBox = (await header.boundingBox())!;
      const box = (await link.boundingBox())!;
      const where = `${await link.innerText()} at ${size.width}x${size.height}`;
      expect
        .soft(box.y - outline, `top of ${where}`)
        .toBeGreaterThanOrEqual(headerBox.y + headerBox.height);
      expect
        .soft(box.y + box.height + outline, `bottom of ${where}`)
        .toBeLessThanOrEqual(size.height);
    }

    await header.getByRole('button', { name: 'Open menu' }).focus();
    await page.keyboard.press('Enter');
    // Home, Contact and LinkedIn of the menu.
    for (let i = 0; i < 3; i++) await page.keyboard.press('Tab');
    for (const card of [email, linkedIn, gitHub]) {
      await page.keyboard.press('Tab');
      await expectSeen(card);
    }

    await footer.getByRole('link').last().focus();
    for (let i = 0; i < 3; i++) await page.keyboard.press('Shift+Tab');
    for (const card of [gitHub, linkedIn, email]) {
      await page.keyboard.press('Shift+Tab');
      await expectSeen(card);
    }
  }
});
