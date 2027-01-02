## build-sitio

- How to add a post: one `.md` file in `src/content/posts/` (the folder is born with the first one), with `date` in quotes (`'2026-12-28'`: without them YAML turns 2027-02-30 into March 2), `network` and `url`, and under them the text as it went out, as plain text and not Markdown.
- The build with the sample posts: `SAMPLE_POSTS=1 npm run build` writes `dist-sample/` from `tests/sample-posts/`; serve it with `SAMPLE_POSTS=1 npx astro preview --port <n> --ignore-lock`. `dist/` never has them.
- The files of posts are in `.prettierignore`: Prettier would rewrite their text.
- With no posts the build prints two harmless warnings: the folder is missing and the collection is empty.
- In a post file `url` starts with `https://` and the text cannot be empty; a file that does not end in `.md` is ignored with no error.
- The temporary copy of the site that a test builds is now `withSiteCopy` in `tests/integration/site-copy.ts`, and no longer part of `counters.test.ts`. Only `src/` can be written in the copy: the other folders are links to the real ones. A build there takes about 1 s.
- A failed build writes its error with the path of the file under "Location:".
- Each section of a page carries `py-14 sm:py-16` (`cv.astro`, and "Latest post" in `index.astro`).
- Tests that pin the site with no posts as literals, and that the first real post would break: `tests/integration/counters.test.ts` ("0 publications", seen by `npm run check`), `home.spec.ts` (text of the Writing card) and `section-cards.spec.ts` (notice of `/writing`). C10 asks that adding a post needs nothing else touched.
- `src/components/PublicationFilter.astro` hides the `<li>` of `/writing` by their `data-publication-type`: a card without it (an article, in P13) is ignored by the filter.

## proof-sitio

- The walk of a criterion that names the sample build needs `SAMPLE_POSTS=1`, in the build and in the preview.
