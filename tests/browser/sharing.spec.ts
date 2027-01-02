import { expect, test } from '@playwright/test';

const publicSite = 'https://bettogamer.github.io/';

const sharedPages = [
  {
    address: 'https://bettogamer.github.io/',
    title: 'Carlos Gomez · Projects and writing',
    description:
      'Carlos Gomez builds developer tools for coding with AI agents and libraries for World of Warcraft addons. His projects and his writing live here.',
    image: 'https://bettogamer.github.io/share/home.png',
  },
  {
    address: 'https://bettogamer.github.io/cv/',
    title: 'CV · Carlos Gomez',
    description:
      'Curriculum vitae of Carlos Gomez, Senior Mobile Engineer: technical skills, seven positions since 2005, education and languages, with a PDF to download.',
    image: 'https://bettogamer.github.io/share/cv.png',
  },
  {
    address: 'https://bettogamer.github.io/projects/',
    title: 'Projects · Carlos Gomez',
    description:
      'Projects by Carlos Gomez: developer tools and libraries for Claude Code and World of Warcraft addons, and web apps built solo with agent-assisted workflows.',
    image: 'https://bettogamer.github.io/share/projects.png',
  },
  {
    address: 'https://bettogamer.github.io/writing/',
    title: 'Writing · Carlos Gomez',
    description:
      'Writing by Carlos Gomez: short posts and longer articles, in one place. Each post keeps its text, its date and a link to where it first went out.',
    image: 'https://bettogamer.github.io/share/writing.png',
  },
];

test('P6 C4, C1, C2, C5, C3, C6: a search engine goes from robots.txt to every page, and reads in each its card, its person and its icon', async ({
  page,
  baseURL,
}) => {
  // The public addresses are followed as they are written, and this build answers them.
  // Any other address is noted and gets no answer, so the test never uses the network.
  const unwanted: string[] = [];
  await page.route('**/*', async (route) => {
    const request = route.request();
    const isOwn = request.url().startsWith(publicSite);
    if (!isOwn || request.resourceType() === 'font')
      unwanted.push(request.url());
    if (!isOwn) return route.abort();
    const url = request.url().replace(publicSite, `${baseURL}/`);
    await route.fulfill({ response: await route.fetch({ url }) });
  });

  const open = async (address: string) => {
    const response = (await page.goto(address))!;
    expect(response.status(), `answer of ${address}`).toBe(200);
    return response.text();
  };
  const openSitemap = async (address: string) =>
    [...(await open(address)).matchAll(/<loc>([^<]*)<\/loc>/g)].map(
      ([, listed]) => listed,
    );
  // The browser has to draw the image, not only receive a file.
  const readImage = (address: string) =>
    page.evaluate(async (src) => {
      const response = await fetch(src);
      const { size: bytes } = await response.blob();
      const image = new Image();
      image.src = src;
      const isDrawn = await image.decode().then(
        () => true,
        () => false,
      );
      const { naturalWidth: width, naturalHeight: height } = image;
      return { status: response.status, isDrawn, bytes, width, height };
    }, address);

  const robots = await open('https://bettogamer.github.io/robots.txt');
  expect(robots).toMatch(/^User-agent: \*$/m);
  expect(robots, 'no route is closed').not.toMatch(/^Disallow:[ \t]*\S/im);
  const [, sitemap] = robots.match(/^Sitemap: (.*)$/m) ?? [];
  expect(sitemap).toBe('https://bettogamer.github.io/sitemap-index.xml');

  const listed: string[] = [];
  for (const map of await openSitemap(sitemap))
    listed.push(...(await openSitemap(map)));
  expect(listed.sort()).toEqual(sharedPages.map(({ address }) => address));

  for (const { address, title, description, image } of sharedPages) {
    await open(address);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      address,
    );

    const card = await page
      .locator('meta:is([name], [property])')
      .evaluateAll((tags) =>
        Object.fromEntries(
          tags.map((tag) => [
            tag.getAttribute('property') ?? tag.getAttribute('name'),
            tag.getAttribute('content'),
          ]),
        ),
      );
    expect(card, `card of ${address}`).toMatchObject({
      description,
      author: 'Carlos Gomez',
      'og:type': 'website',
      'og:site_name': 'Carlos Gomez',
      'og:locale': 'en_US',
      'og:url': address,
      'og:title': title,
      'og:description': description,
      'og:image': image,
      'og:image:alt': title,
      'twitter:card': 'summary_large_image',
    });
    expect(
      Object.keys(card).filter((name) => name.startsWith('twitter:')),
      'tags of X, with no account',
    ).toEqual(['twitter:card']);

    const shared = await readImage(card['og:image']!);
    expect(shared, image).toMatchObject({
      status: 200,
      isDrawn: true,
      width: 1200,
      height: 630,
    });
    expect(shared.bytes, `bytes of ${image}`).toBeLessThan(300_000);

    const { '@graph': graph } = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent())!,
    );
    expect(graph, `structured data of ${address}`).toEqual([
      expect.objectContaining({ '@type': 'WebSite', name: 'Carlos Gomez' }),
      // Nothing else about the person: no email, phone, postal address or other name.
      {
        '@type': 'Person',
        '@id': expect.any(String),
        name: 'Carlos Gomez',
        alternateName: 'bettogamer',
        jobTitle: 'Senior Mobile Engineer',
        url: 'https://bettogamer.github.io/',
        sameAs: [
          'https://www.linkedin.com/in/c-alberto-gomez/',
          'https://github.com/bettogamer',
        ],
      },
    ]);

    await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
      'href',
      '/favicon.svg',
    );
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
      'href',
      '/apple-touch-icon.png',
    );
  }

  const drawn = { status: 200, isDrawn: true };
  expect(await readImage('/favicon.svg')).toMatchObject(drawn);
  // Browsers ask for this one by themselves. Playwright aborts it inside a routed page,
  // so it is requested from outside and drawn from what came.
  const favicon = await page.request.get(`${baseURL}/favicon.ico`);
  expect(favicon.status(), 'answer of /favicon.ico').toBe(200);
  const faviconData = (await favicon.body()).toString('base64');
  expect(
    await readImage(`data:image/x-icon;base64,${faviconData}`),
    '/favicon.ico',
  ).toMatchObject(drawn);
  expect(await readImage('/apple-touch-icon.png')).toMatchObject({
    ...drawn,
    width: 180,
    height: 180,
  });

  expect(unwanted, 'requests to other sites and downloaded fonts').toEqual([]);
});
