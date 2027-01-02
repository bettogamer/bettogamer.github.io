## build-sitio

- `tests/integration/counters.test.ts` edits a copy of `src/data/projects.ts` by matching a literal line (`export const projects: Project[] = [`) and inserts a project there: reshaping that file, or adding a required field to a project, means updating the test.
- A text that only a script shows goes in an empty element with `empty:hidden`: the "hides nothing" test of `projects.test.ts` rejects `hidden` in `main`. The text is still inside the inline script of the published HTML: a test that looks for it strips the scripts first.
- `ProjectCard.astro` no longer exists: the "↗" in `flex items-center gap-1` that "Gotchas" cites is in `ProjectDetailCard.astro`.
- `full-home.spec.ts` follows the link of a project card, not the whole card.
- The `P2 C2` test of `navigation.spec.ts` names the last link of the `main` of the home page: changing the cards there breaks it, and only the browser test shows it, not `npm run check`.
- To walk with the text size of the browser itself, launch Chrome with `--blink-settings=defaultFontSize=32`.
- `npx playwright test home.spec` also runs `full-home.spec.ts`: the name is a pattern. Give the full path.
- A full-page capture taken after scrolling shows the fixed header in the middle of the page: it is the capture, not a defect.
- `projects.spec.ts` covers the two filters combined and the notice when nothing matches, with the mouse and the keyboard: a phase that changes the status of a project updates its literals too, not only one that adds a project.
- `home.spec.ts` pins the projects in progress, not every project.
- It does not say which prefix, if any, a documentation commit takes: the log uses "Recetas:", "Plan:" and "Spec de P8:".

## review-sitio

- "Already enforced" gives `npm run check` without a warning: it runs in a clone, as "Gotchas" says further down.
- `toHaveText` of Playwright normalises no-break spaces: a browser test that uses it does not see whether the count line changes when the figure stays the same.
- When local `main` is ahead of `origin/main`, the base of the review hides commits that the pull request publishes: read `git log -p origin/main..main` too.
- A plain clone has no local `main`: compare with `origin/main` there.
- Give each reviewer its own `SITE_PORT` when launching them: nothing assigns one.

## proof-sitio

- For the text at 200 %, `--blink-settings=defaultFontSize=32` works too, without the persistent profile.
- That a live region is announced again is checked with a `MutationObserver` on `main [role=status]`: the text changes even when the figure does not.
- "Shrunk" captures: ImageMagick is not installed on the Mac; they are tiled in a page of Chrome.
