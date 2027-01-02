import { expect, test } from '@playwright/test';

test('P9 C6, C1, C3, C4, C2, C7: a visitor goes from the latest post to all the writing, filters it with the mouse and with the keyboard, and opens the originals', async ({
  page,
}) => {
  // The test follows the links of the posts without depending on the network.
  for (const address of [
    'https://www.linkedin.com/**',
    'https://example.com/**',
  ]) {
    await page.route(address, (route) =>
      route.fulfill({ contentType: 'text/html', body: '<h1>Original</h1>' }),
    );
  }
  await page.goto('/');
  const main = page.getByRole('main');
  const filter = main.getByRole('group', { name: 'Filter by type' });
  const button = (name: string) =>
    filter.getByRole('button', { name, exact: true });
  const countLine = main.getByRole('status');
  const shortPost = '2026-12-28';
  const longPost = '2026-12-10';

  // By role, a hidden card is not found: these are the cards that are seen and read aloud.
  const expectFiltered = async (
    chosen: string,
    count: string,
    dates: string[],
  ) => {
    await expect(filter.getByRole('button', { pressed: true })).toHaveText([
      chosen,
    ]);
    await expect(filter.getByRole('button')).toHaveText([
      'All (2)',
      'Posts (2)',
      'Articles (0)',
    ]);
    await expect(countLine).toHaveText(count);
    await expect(main.getByRole('listitem')).toContainText(dates);
    await expect(main.getByText('No articles yet.')).toBeVisible({
      visible: dates.length === 0,
    });
    await expect(page).toHaveURL(/\/writing\/?$/);
  };
  const expectAll = () =>
    expectFiltered('All (2)', 'Showing 2 of 2', [shortPost, longPost]);

  await main.getByRole('link', { name: 'All writing' }).click();
  // It also waits for the page to load, and with it the script of the filter.
  await page.waitForURL(/\/writing\/?$/);
  await expect(page).toHaveTitle('Writing · Carlos Gomez');
  await expectAll();
  // The long post has a word of 60 characters, wider than the card of a phone.
  const sidewaysScroll = await page.evaluate(() => {
    const { scrollWidth, clientWidth } = document.documentElement;
    return scrollWidth - clientWidth;
  });
  expect(sidewaysScroll, 'pixels of sideways scroll').toBe(0);

  // The count is the same, but its text has to change for a screen reader to announce it.
  const countBefore = await countLine.textContent();
  await button('Posts (2)').click();
  await expectFiltered('Posts (2)', 'Showing 2 of 2', [shortPost, longPost]);
  expect(await countLine.textContent()).not.toBe(countBefore);
  await button('Articles (0)').click();
  await expectFiltered('Articles (0)', 'Showing 0 of 2', []);
  await button('All (2)').click();
  await expectAll();

  // From here on, only the keyboard: the focus stays on the chosen button.
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(button('Articles (0)')).toBeFocused();
  await expectFiltered('Articles (0)', 'Showing 0 of 2', []);
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Space');
  await expect(button('Posts (2)')).toBeFocused();
  await expectFiltered('Posts (2)', 'Showing 2 of 2', [shortPost, longPost]);
  await page.keyboard.press('Tab');

  const links = [
    {
      name: 'Post of 2026-12-28 on LinkedIn',
      address: 'https://www.linkedin.com/posts/sample-short-post',
    },
    {
      name: 'https://example.com/sample-post',
      address: 'https://example.com/sample-post',
    },
    {
      name: 'Post of 2026-12-10 on LinkedIn',
      address: 'https://www.linkedin.com/posts/sample-long-post',
    },
    {
      name: 'https://example.com/long-sample-post',
      address: 'https://example.com/long-sample-post',
    },
  ];
  for (const { name } of links) {
    await page.keyboard.press('Tab');
    const link = main.getByRole('link', { name, exact: true });
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS('outline-style', 'solid');
    await expect(link).toHaveCSS('outline-width', '2px');
  }

  await page.reload();
  await expectAll();

  for (const { name, address } of links) {
    await main.getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(address);
    await page.goBack();
  }
});
