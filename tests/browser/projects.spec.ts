import { expect, test } from '@playwright/test';

test('P5 C6, C5, P8 C3, C4, C5: a recruiter opens the projects page from the home page and combines its two filters with the mouse and with the keyboard', async ({
  page,
}) => {
  await page.goto('/');
  const main = page.getByRole('main');
  const statusRow = main.getByRole('group', { name: 'Filter by status' });
  const typeRow = main.getByRole('group', { name: 'Filter by type' });
  const statusButton = (name: string) =>
    statusRow.getByRole('button', { name, exact: true });
  const typeButton = (name: string) =>
    typeRow.getByRole('button', { name, exact: true });
  const notice = main.getByText('No projects match both filters.');

  // By role, a hidden card is not found: these are the cards that are seen and read aloud.
  const expectFiltered = async (
    status: string,
    type: string,
    count: string,
    projects: string[],
  ) => {
    await expect(statusRow.getByRole('button', { pressed: true })).toHaveText([
      status,
    ]);
    await expect(typeRow.getByRole('button', { pressed: true })).toHaveText([
      type,
    ]);
    await expect(main.getByRole('status')).toHaveText(count);
    await expect(main.getByRole('heading', { level: 2 })).toHaveText(projects);
    await expect(notice).toBeVisible({ visible: projects.length === 0 });
    await expect(page).toHaveURL(/\/projects\/?$/);
  };
  const expectAll = () =>
    expectFiltered('All (6)', 'All (6)', 'Showing 6 of 6', [
      'bstack',
      'Barebone',
      'Briefly',
      'SimonCloud',
      'taintlint',
      'weave',
    ]);

  await main.getByRole('link', { name: 'All projects' }).click();
  // It also waits for the page to load, and with it the script of the filters.
  await page.waitForURL(/\/projects\/?$/);
  await expect(page).toHaveTitle('Projects · Carlos Gomez');
  await expect(statusRow.getByRole('button')).toHaveText([
    'All (6)',
    'In progress (4)',
    'Finished (2)',
  ]);
  await expect(typeRow.getByRole('button')).toHaveText([
    'All (6)',
    'Web apps (2)',
    'Developer tools (2)',
    'Libraries (2)',
  ]);
  await expectAll();

  await statusButton('In progress (4)').click();
  await expectFiltered('In progress (4)', 'All (6)', 'Showing 4 of 6', [
    'bstack',
    'Barebone',
    'Briefly',
    'SimonCloud',
  ]);
  await typeButton('Libraries (2)').click();
  await expectFiltered('In progress (4)', 'Libraries (2)', 'Showing 1 of 6', [
    'Barebone',
  ]);
  await statusButton('All (6)').click();
  await expectFiltered('All (6)', 'Libraries (2)', 'Showing 2 of 6', [
    'Barebone',
    'weave',
  ]);
  await typeButton('All (6)').click();
  await expectAll();

  // From here on, only the keyboard: the focus stays on the chosen button.
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Space');
  await expect(statusButton('Finished (2)')).toBeFocused();
  await expectFiltered('Finished (2)', 'All (6)', 'Showing 2 of 6', [
    'taintlint',
    'weave',
  ]);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(typeButton('Web apps (2)')).toBeFocused();
  await expectFiltered('Finished (2)', 'Web apps (2)', 'Showing 0 of 6', []);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  await expect(typeButton('Developer tools (2)')).toBeFocused();
  await expectFiltered(
    'Finished (2)',
    'Developer tools (2)',
    'Showing 1 of 6',
    ['taintlint'],
  );

  // After the last button, the next stop skips the links of the hidden cards.
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(
    main.getByRole('link', { name: 'taintlint on GitHub' }),
  ).toBeFocused();

  await page.reload();
  await expectAll();
});
