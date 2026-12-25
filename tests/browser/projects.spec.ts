import { expect, test } from '@playwright/test';

test('P5 C6, C4, C5: a recruiter opens the projects page from the home page and filters it with the mouse and with the keyboard', async ({
  page,
}) => {
  await page.goto('/');
  const main = page.getByRole('main');
  const filter = main.getByRole('group', { name: 'Filter by type' });
  const button = (name: string) =>
    filter.getByRole('button', { name, exact: true });

  // By role, a hidden card is not found: these are the cards that are seen and read aloud.
  const expectFiltered = async (
    chosen: string,
    count: string,
    projects: string[],
  ) => {
    await expect(filter.getByRole('button', { pressed: true })).toHaveText([
      chosen,
    ]);
    await expect(main.getByRole('status')).toHaveText(count);
    await expect(main.getByRole('heading', { level: 2 })).toHaveText(projects);
    await expect(page).toHaveURL(/\/projects\/?$/);
  };
  const expectAll = () =>
    expectFiltered('All (6)', 'Showing 6 of 6', [
      'bstack',
      'taintlint',
      'weave',
      'craft',
      'Pronóstico Mundial 2026',
      'SimonCloud',
    ]);

  await main.getByRole('link', { name: 'All projects' }).click();
  // It also waits for the page to load, and with it the script of the filter.
  await page.waitForURL(/\/projects\/?$/);
  await expect(page).toHaveTitle('Projects · Carlos Gomez');
  await expect(filter.getByRole('button')).toHaveText([
    'All (6)',
    'Web apps (2)',
    'Developer tools (2)',
    'Libraries (2)',
  ]);
  await expectAll();

  await button('Web apps (2)').click();
  await expectFiltered('Web apps (2)', 'Showing 2 of 6', [
    'Pronóstico Mundial 2026',
    'SimonCloud',
  ]);
  await button('All (6)').click();
  await expectAll();

  // From here on, only the keyboard: the focus stays on the chosen button.
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  await expect(button('Developer tools (2)')).toBeFocused();
  await expectFiltered('Developer tools (2)', 'Showing 2 of 6', [
    'bstack',
    'taintlint',
  ]);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(button('Libraries (2)')).toBeFocused();
  await expectFiltered('Libraries (2)', 'Showing 2 of 6', ['weave', 'craft']);

  // The next stop skips the links of the hidden cards.
  await page.keyboard.press('Tab');
  await expect(
    main.getByRole('link', { name: 'weave on GitHub' }),
  ).toBeFocused();

  await page.reload();
  await expectAll();
});
