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
- Line 220 or so still speaks of the contact cards of the home page, which are gone.
- `navigation.spec.ts` also holds the footer at 768 px, its narrowest window with three columns, with the text at 200 %.
- `counters.test.ts` reads the text of the section cards, and skips `aria-hidden` spans: anything else added between the name and the number breaks C7.
- `build.js red` and `green` take a criterion marked `walk` when a finding of the walk gets a test.
- An arrow inside a `font-mono` line comes out smaller than the others: give it `font-sans` (`SectionCard.astro`).
- A `<wbr>`, or any element, inside an `inline-flex` link becomes a flex item of its own: wrap the text in one `<span>` (`SiteFooter.astro`).
- `tests/integration/footer.test.ts` pins the email of the footer and where it may break.

## review-sitio

- Standards, item 3: the plan in force is `docs/plan/plan-sitio-del-trabajo.md`; its decisions come before those of `plan-sitio-personal.md`.
- "Already enforced": `npm run check` also runs `tests/unit`.
- A shallow clone does not build from P7 on: clone with the full history.
- `counters.test.ts` links the real `node_modules` and writes in its `.astro/vite-sync`: run it in a clone with its own `node_modules`.
- It does not say whether a browser test that proves no criterion needs the phase prefix in its name; several have none.
- Reviewers run at the same time: each takes a different `SITE_PORT`, and checks that it is free.
- With the text at 200 %, look also between 768 and 1024 px: the footer has three columns there and the criteria name only 390, 1024 and 1440 px.

## proof-sitio

- The 200 % recipe uses only Chrome's font preference, which moves the breakpoints: with it the menu button shows up to 1440 px. A criterion about the header links from 1024 px also needs `html { font-size: 200% }`.
- It does not say how to prove the "Updated" date when the last commit of `src/` or `public/` is from the build day: build a full clone with that commit backdated and a later commit that touches only `docs/`.
- The published site answers `/projects` and `/cv` with a 301: to compare with it, ask with the trailing slash.
- It does not say what to name as phone and desktop evidence for a criterion that does not depend on the viewport (C10: the share images and the map).
