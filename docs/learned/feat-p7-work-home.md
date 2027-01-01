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
