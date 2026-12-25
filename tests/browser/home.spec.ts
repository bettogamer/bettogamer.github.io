import { expect, test } from '@playwright/test';

test('C1, C2: a visitor reads who this is and finds the three contact cards', async ({
  page,
}) => {
  await page.goto('/');

  // The snapshot checks the order, and `/url` where each link points.
  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - main:
      - heading "Carlos Gomez" [level=1]
      - paragraph: Senior Mobile Engineer · iOS & Android
      - paragraph: /^Senior mobile engineer with over 20 years .* core to how I work\\.$/
      - heading "Contact" [level=2]
      - list:
        - listitem:
          - link "Email betto.gomez@icloud.com":
            - /url: mailto:betto.gomez@icloud.com
        - listitem:
          - link "LinkedIn in/c-alberto-gomez":
            - /url: https://www.linkedin.com/in/c-alberto-gomez/
        - listitem:
          - link "GitHub @bettogamer":
            - /url: https://github.com/bettogamer
  `);

  // A click on the title makes Tab continue from there, past the links of the header.
  await page.getByRole('heading', { level: 1 }).click();
  for (const name of ['Email', 'LinkedIn', 'GitHub']) {
    await page.keyboard.press('Tab');
    await expect(
      page.getByRole('main').getByRole('link', { name }),
    ).toBeFocused();
  }

  const sidewaysScroll = await page.evaluate(() => {
    const { scrollWidth, clientWidth } = document.documentElement;
    return scrollWidth - clientWidth;
  });
  expect(sidewaysScroll, 'pixels of sideways scroll').toBe(0);
});
