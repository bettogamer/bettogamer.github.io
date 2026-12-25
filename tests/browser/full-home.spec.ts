import { expect, test } from '@playwright/test';

test('P3 C1, C4, C5: a recruiter goes down to the projects, opens one, comes back and goes down to the contact cards', async ({
  page,
}, { project }) => {
  // The test opens a project without depending on GitHub.
  await page.route('https://github.com/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<h1>GitHub</h1>' }),
  );
  // In a short window the page has to scroll, so a header that covers the title shows.
  const { width } = project.use.viewport!;
  await page.setViewportSize({ width, height: 400 });
  await page.goto('/');

  const main = page.getByRole('main');
  const expectTitleBelowHeader = async (name: string) => {
    const title = main.getByRole('heading', { name, exact: true });
    await expect(title).toBeInViewport({ ratio: 1 });
    const headerBox = (await page.getByRole('banner').boundingBox())!;
    const titleBox = (await title.boundingBox())!;
    expect(titleBox.y, `top of the ${name} title`).toBeGreaterThanOrEqual(
      headerBox.y + headerBox.height,
    );
  };

  await main.getByRole('link', { name: 'See projects' }).click();
  await expect(page).toHaveURL('/#projects');
  await expectTitleBelowHeader('Projects');

  // The whole card is the link, so a click on its description opens the project.
  await main.getByText('A development process for Claude Code').click();
  await expect(page).toHaveURL('https://github.com/bettogamer/bstack');
  await page.goBack();

  await main.getByRole('link', { name: 'Get in touch' }).press('Enter');
  await expect(page).toHaveURL('/#contact');
  await expectTitleBelowHeader('Contact');
});

test('the contact cards stay inside the page when the text is twice as large', async ({
  page,
}) => {
  await page.goto('/');
  await page.addStyleTag({ content: 'html { font-size: 200% }' });

  const { width } = page.viewportSize()!;
  const cards = page.locator('#contact').getByRole('link');
  await expect(cards).toHaveCount(3);
  for (const card of await cards.all()) {
    const box = (await card.boundingBox())!;
    expect(box.x + box.width, 'right edge of the card').toBeLessThanOrEqual(
      width,
    );
    // The text also has to break inside its card, not only the card fit.
    const textFits = await card.evaluate(
      (element) => element.scrollWidth <= element.clientWidth,
    );
    expect(textFits, 'the text fits in the card').toBe(true);
  }
});

test('the text of the figure cards stays inside them at 320 px when it is twice as large', async ({
  page,
}, { project }) => {
  test.skip(project.name !== 'phone', 'a width that only phones have');
  await page.setViewportSize({ width: 320, height: 664 });
  await page.goto('/');
  await page.addStyleTag({ content: 'html { font-size: 200% }' });

  const cards = page.getByRole('main').getByRole('list').first();
  const overflowing = await cards.locator('li > div').evaluateAll((elements) =>
    elements
      .filter((element) => {
        const text = document.createRange();
        text.selectNodeContents(element);
        const { right } = text.getBoundingClientRect();
        return right > element.getBoundingClientRect().right;
      })
      .map((element) => element.textContent),
  );
  expect(overflowing, 'cards with text past their edge').toEqual([]);
});
