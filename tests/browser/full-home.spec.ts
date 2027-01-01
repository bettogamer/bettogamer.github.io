import { expect, test } from '@playwright/test';

test('P3 C4: a visitor opens a project from its card', async ({ page }) => {
  // The test opens a project without depending on GitHub.
  await page.route('https://github.com/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<h1>GitHub</h1>' }),
  );
  await page.goto('/');

  // The whole card is the link, so a click on its description opens the project.
  await page
    .getByRole('main')
    .getByText('A development process for Claude Code')
    .click();
  await expect(page).toHaveURL('https://github.com/bettogamer/bstack');
});

test('the text of the section cards stays inside them at 320 px when it is twice as large', async ({
  page,
}, { project }) => {
  test.skip(project.name !== 'phone', 'a width that only phones have');
  await page.setViewportSize({ width: 320, height: 664 });
  await page.goto('/');
  await page.addStyleTag({ content: 'html { font-size: 200% }' });

  const cards = page.getByRole('main').getByRole('list').first();
  const overflowing = await cards.locator('li > a').evaluateAll((elements) =>
    elements
      .filter((element) => {
        const text = document.createRange();
        text.selectNodeContents(element);
        const { right } = text.getBoundingClientRect();
        return right > element.getBoundingClientRect().right;
      })
      .map((element) => element.textContent),
  );
  await expect(cards.locator('li > a')).toHaveCount(2);
  expect(overflowing, 'cards with text past their edge').toEqual([]);
});
