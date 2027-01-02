## build-sitio

- How to add a post: one `.md` file in `src/content/posts/` (the folder is born with the first one), with `date` in quotes (`'2026-12-28'`: without them YAML turns 2027-02-30 into March 2), `network` and `url`, and under them the text as it went out, as plain text and not Markdown.
- The build with the sample posts: `SAMPLE_POSTS=1 npm run build` writes `dist-sample/` from `tests/sample-posts/`; serve it with `SAMPLE_POSTS=1 npx astro preview --port <n> --ignore-lock`. `dist/` never has them.
- The files of posts are in `.prettierignore`: Prettier would rewrite their text.
- With no posts the build prints two harmless warnings: the folder is missing and the collection is empty.
- In a post file `url` starts with `https://` and the text cannot be empty; a file that does not end in `.md` is ignored with no error.
- The temporary copy of the site that a test builds is now `withSiteCopy` in `tests/integration/site-copy.ts`, and no longer part of `counters.test.ts`. Only `src/` can be written in the copy: the other folders are links to the real ones. A build there takes about 1 s.
- A failed build writes its error with the path of the file under "Location:".
- Each section of a page carries `py-14 sm:py-16` (`cv.astro`, and "Latest post" in `index.astro`).
- Adding a post touches no test: `counters.test.ts` counts the files of `src/content/posts/`, and the browser tests run on the sample build (`SAMPLE_POSTS` in `playwright.config.ts`, which builds `dist-sample/`, not `dist/`), so their literals say "Writing 2". The site with no posts is read by `added-post.test.ts`.
- A post whose text carries an email, or 7 to 15 digits together or split by separators, fails the `C5` tests of `pages.test.ts`: it is the privacy guard, not a defect.
- A test that runs `node --test` inside another removes `NODE_TEST_CONTEXT` from the environment, or the inner run reports nothing.
- In a copy made by `withSiteCopy`, `.git` leads to the real repository: remove it and run `git init` before any commit there.
- `src/components/PublicationFilter.astro` hides the `<li>` of `/writing` by their `data-publication-type`: a card without it (an article, in P13) is ignored by the filter.
- `npm run check` never builds the sample: an integration test about the sample posts builds its own copy with `withSiteCopy` and `SAMPLE_POSTS=1`, and reads `dist-sample/` there (`writing.test.ts`).
- The literals of `sharing.spec.ts` are those of the sample build: its description of `/writing` is the one with posts. The one without posts is only in `writing.test.ts`.
- A Playwright script in the temporary folder does not find the package: link `node_modules` into that folder first.
- `home.spec.ts` does not pin the whole `main`: its snapshot only requires what it lists, in order, so a block added to the page gives no failure.
- `writing.spec.ts` walks from "All writing" to `/writing`: the filter with the mouse and the keyboard, the links of the cards and the reload. Its literals change with `tests/sample-posts/` and when P13 adds articles.
- `section-cards.spec.ts` no longer pins the notice of `/writing`: it expects two cards. `added-post.test.ts` reads the notice.
- "The published PDF" still describes the input `pronostico-link`, which `../CV/cv/CV.typ` no longer has.
- The tests of `writing.test.ts` build their own copies of the site: one of them runs with `node --test --test-name-pattern "<name>" tests/integration/writing.test.ts`, with no `npm run build` first.
- The loader of the posts (`post-files`, in `content.config.ts`) drops what Astro renders: `render(entry)` gives no content for a post, and `deferRender: true` does not replace that. Articles written in real Markdown (P13) need a collection of their own with plain `glob`. The two warnings of a build with no posts now start with `[post-files]`.
- `buildWritingWithPost`, in `writing.test.ts`, builds a copy of the site whose only post is the text it is given.

## proof-sitio

- The walk of a criterion that names the sample build needs `SAMPLE_POSTS=1`, in the build and in the preview.
- Both builds can be served at once, because they read different folders: `SAMPLE_POSTS=1 npx astro preview --port 43210 --ignore-lock` (`dist-sample/`) and `npx astro preview --port 43211 --ignore-lock` (`dist/`). With `--ignore-lock` the preview stays in the foreground: stop it by its process id.

## review-sitio

- The sample build (`SAMPLE_POSTS=1 npm run build`, in `dist-sample/`) is the one the browser tests run on; `dist/` is the published one.
- The names of companies the owner applied to are private: they never go in a document, a handoff or a commit of this repository.
