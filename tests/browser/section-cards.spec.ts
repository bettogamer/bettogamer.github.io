import { expect, test } from '@playwright/test';

test('P7 C5, C6, C7, C9: a visitor enters Projects with the mouse and Writing with the keyboard from the cards of the home page', async ({
  page,
}, { project }) => {
  await page.goto('/');
  const main = page.getByRole('main');
  const header = page.getByRole('banner');
  // On the phone the menu is hidden until its button opens it.
  const navigation = header.getByRole('navigation', { name: 'Main' });
  const isPhone = project.name === 'phone';

  const expectOpenPage = async (title: string, current: string) => {
    await expect(main.getByRole('heading', { level: 1 })).toHaveText(title);
    if (isPhone)
      await header.getByRole('button', { name: 'Open menu' }).click();
    await expect(navigation.getByRole('link')).toHaveText(
      isPhone
        ? ['Home', 'Projects 6', 'Writing 0', 'CV', /^LinkedIn/]
        : ['Home', 'Projects 6', 'Writing 0', 'CV'],
    );
    await expect(
      navigation.locator('[aria-current="page"]:visible'),
    ).toHaveText([current]);
  };

  // The whole card is the link, so a click on its detail opens the section.
  await main.getByText('Developer tools, libraries and web apps').click();
  await expect(page).toHaveURL(/\/projects\/?$/);
  await expectOpenPage('Projects', 'Projects 6');

  await navigation.getByRole('link', { name: 'Home' }).click();
  await expectOpenPage('Carlos Gomez', 'Home');
  if (isPhone) await header.getByRole('button', { name: 'Close menu' }).click();

  // A click on the title makes Tab continue from there, past the links of the header.
  await main.getByRole('heading', { level: 1 }).click();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  const writingCard = main.getByRole('link', { name: /^Writing 0/ });
  await expect(writingCard).toBeFocused();
  await expect(writingCard).toHaveCSS('outline-style', 'solid');
  await expect(writingCard).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/writing\/?$/);
  await expectOpenPage('Writing', 'Writing 0');
  await expect(main.getByRole('paragraph')).toHaveText([
    'Short posts and longer articles, in one place.',
    'Nothing published yet. The first post will appear here.',
  ]);
});
