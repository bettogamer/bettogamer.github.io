## build-sitio

- `navigationLinks` and the sections with their counters live in `src/data/navigation.ts`, no longer in `links.ts`.
- `tests/integration/counters.test.ts` builds a temporary copy of the site that links every folder but `src/`, `.git` included: what the build reads from git has to work there too.
- A new navigation entry also breaks `cv.spec.ts` (exact link name) and the Shift+Tab count of `navigation.spec.ts`.
- The build needs the full git history (`src/data/last-update.ts`): a shallow copy or a `git archive` of a version from P7 on does not build. To compare with such a version, use `git worktree` or a full clone.
- The line with the city and the availability is written only in `scripts/draw-share-images.ts` now, no longer in `index.astro`.
- The phone pattern of `pages.test.ts` skips full dates written `YYYY-MM-DD`.
- `tests/unit/` exists: `node --test tests/unit/<name>.test.ts`.
- The checkout of `deploy.yml` needs `fetch-depth: 0`: without it the build stops in CI.
- On macOS the shell is zsh: quote an address of `gh api` that carries `?ref=`.
- `StatCard.astro` is gone: the example of `{value}{' '}` is `SiteHeader.astro`.
- `home.spec.ts` pins the pill, the two section cards and the projects, and its Tab order; `full-home.spec.ts` opens a project card and holds the section cards at 320 px with the text at 200 %; `cv.spec.ts` enters the CV from the header. There are no buttons, figures or contact cards on the home page any more.
- `pages.test.ts` needs the email on at least one page: it is in the footer, from `contactLinks` of `links.ts`.
- The "Site" column of the footer reads `navigationLinks`: reordering the header reorders the footer and its snapshot in `navigation.spec.ts`.
- `html { font-size: 200% }` leaves the breakpoints where they are; the font size of the browser moves them too (the menu button shows at 1440 px).
- `counters.test.ts` counts every `<li>` in the `main` of `/writing` as a publication: another list there breaks the count.
- `section-cards.spec.ts` goes from the home page to `/projects` and `/writing` by their cards. It pins "Projects 6", "Writing 0", the navigation list and the notice of `/writing` as literals: a phase that adds a project, a publication or a navigation entry updates it.
- To see a browser test fail without touching the product: `git clone` into the temporary folder, `node_modules` linked and its own `SITE_PORT`.
