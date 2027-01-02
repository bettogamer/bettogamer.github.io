---
name: build-sitio
description: How a change of the personal site (bettogamer.github.io) is built, the branch, the commands that run one test at each level, where tests go, the order inside a slice and what must not be touched. Read by the build-from-spec skill of bstack and by each builder before a slice.
---

# Build the personal site

Written for an agent that has never seen this application and reads this in the middle of a task.

A static site: Astro 7, Tailwind 4 and TypeScript 6, with npm. No server, no web fonts, no dark
mode, no animations. The words of the domain and the sources are in
`.claude/skills/spec-sitio/SKILL.md`; the colours and measures in `docs/plan/plan-sitio-personal.md`,
section "Referencia"; why Astro, in `docs/adr/0001-*.md`.

## Layout

- `src/pages/`: one file per route. `src/layouts/`: the shell of a page. `src/styles/global.css`:
  Tailwind and the colours, once, as `@theme` tokens; also the serif list of the titles (`font-serif`)
  and the grid (`faint-grid`).
- `src/components/`: the parts of a page, PascalCase (`SiteHeader.astro`).
  The browser script of a component goes in its own `.astro` file.
- `public/`: files served as they are, in the folder of their route (`public/cv/`). A page and
  such a folder can share a route.
- `src/layouts/PageLayout.astro` writes the head of every page and requires `title`, `description` and
  `shareImage`. The image to share is `public/share/<page>.png`, 1200 × 630 px, committed with its page;
  the description is written in the page.
  It also prints the structured data, the same on every page, from `owner.ts` (`jobTitle` is the job title without
  the platforms) and from `elsewhereLinks`: a profile added to the footer enters it too.
- The sitemap comes from `@astrojs/sitemap`, which adds every generated page by itself. The `P6 C7` tests of
  `tests/integration/pages.test.ts` hold every page to its title, description, canonical, image, structured
  data and place in the map, and look for contacts in the files at the root that are not HTML: a new page
  or root file is covered with nothing to add. A `404.html` would fail them: its phase decides the exception.
  `public/robots.txt` is written by hand: its `Sitemap:` line repeats the domain of `astro.config.mjs` and changes
  with it; the `P6 C7` tests fail if that line does not lead to a published map.
- `scripts/`: tools run by hand, never by the build. Tailwind reads this folder too: CSS text in a script can add
  an unused rule to the published CSS. `node scripts/draw-share-images.ts` draws every image to
  share: a new page adds its entry to `shareImages`, runs it on a Mac (it needs Georgia and Chrome) and
  looks at the PNG, at full size and as a phone shows it: an `<img>` 390 px wide in a Playwright page, with
  `deviceScaleFactor` 1 and 3. The line with the city and the availability is written only there: a change
  to it draws every image again.
  `node scripts/draw-icons.ts` makes `public/favicon.ico` and `public/apple-touch-icon.png` from
  `public/favicon.svg`: edit only the SVG and run it again (it needs Chrome, not Georgia). Prettier has no
  parser for `.svg`: `format:check` skips it, and naming one gives an error.
- `src/content/` or `src/data/`: the texts a visitor reads that more than one place uses:
  `owner.ts` (name, headline, tagline and summary) and `links.ts`; `resume.ts` holds the rest of the CV.
  `navigation.ts` holds the navigation and the sections with their counters, which come from `projects.ts` and
  `publications.ts`; the header, the phone menu, the section cards and the "Site" column of the footer read it.
  A text that one page alone uses (the paragraph of the home page) is written
  in that page. A list the page loops over goes in `src/data/` even when one page uses it.
- `astro.config.mjs`: `site: 'https://bettogamer.github.io'` and no `base`. `i18n` lists only the
  languages that exist, English at the root with no prefix.
- `.github/workflows/`: the checks and the deploy. `tests/`: the tests.

These are created by the first slice that needs them.

## The posts

- To add one: a `.md` file in `src/content/posts/` (the folder is born with the first one), with `date` in quotes
  (`'2026-12-28'`: without them YAML turns 2027-02-30 into March 2), `network` and `url`, which starts with
  `https://`, and under them the text as it went out. It is plain text, not Markdown, and cannot be empty. Nothing
  else is touched, no test either. A file that does not end in `.md` is ignored with no error.
- The folder is in `.prettierignore`: Prettier would rewrite the texts.
- The loader (`post-files`, in `content.config.ts`) drops what Astro renders: `render(entry)` gives nothing for a
  post, and `deferRender: true` does not replace that. Articles in real Markdown (P13) need a collection of their
  own with plain `glob`.
- With no posts the build prints two harmless warnings, `[post-files]`: no folder, and an empty collection. A broken
  post stops it, with the path of the file under "Location:".
- The sample build: `SAMPLE_POSTS=1 npm run build` writes `dist-sample/` from `tests/sample-posts/`. `dist/` never has
  them, and `npm run check` does not build the sample.
- `PublicationFilter.astro` hides the `<li>` of `/writing` by `data-publication-type`: a card without it is ignored.

The plan gives the colours and the radius of a card, not the measures of every part of the reference. One
that is missing (a label, a button) is measured on poteto.fyi with Playwright, as "Never" says, and the
measures go in the report.

The head of an inner page is in `cv.astro`, with its measures in D17 of the spec of P4.
A listing page puts its filter below that head, on the plain background (`projects.astro`).
Each section of a page carries `py-14 sm:py-16`.

Besides the spec, read the "Dentro" line of its phase in the plan: it may name a part that no
criterion shows. If your slice is where it belongs, it is yours.

## Creating the project (first slice of P1 only)

By hand, without `npm create astro`, which asks questions and brings a sample page:

- `package.json`: `"private": true`, `"type": "module"`, `"packageManager"` with the npm installed,
  `engines.node` `>=24`. Install `astro`, `tailwindcss`, `@tailwindcss/vite`, and as development
  dependencies `typescript@6`, `@astrojs/check`, `prettier`, `prettier-plugin-astro`,
  `prettier-plugin-tailwindcss`, `@types/node@24`. Commit `package-lock.json`.
- The scripts, with these names, which the rest of this recipe and the CI use:
  `dev`, `build` (`astro build`), `preview` (`astro preview`), `types` (`astro check`),
  `format` (writes), `format:check`, `test` (the files of `tests/unit`, `tests/integration` and
  `tests/contract`), `check` (types, format:check, build, test, in that order and stopping at the
  first that fails), `check:full` (`check`, then `test:browser` once it exists).
  `test` must not fail while there is no test file yet.
- `.gitignore` (`node_modules/`, `dist/`, `.astro/`, and what the browser test leaves),
  `.gitattributes` with `* text=auto eol=lf`, `.prettierignore` with `docs/`, `.claude/`,
  `package-lock.json` and `dist/`.
- `AGENTS.md`: at most 40 lines: what this is, the commands, and where the recipes, the plan and
  the ADRs are. It points, it does not repeat.
- `npm audit` once: what it says goes in the report. No `npm audit fix --force`.

## Branch and commits

- Branch `feat/p<N>-<slug>` from `main`, slug in English (`feat/p1-minimal-home`).
- Commit messages in Spanish, one plain sentence about what changes, as in `git log`:
  `Plan del sitio personal y ADR-0001 (Astro y Tailwind)`. No attribution lines.
  The log also starts some documentation commits with `Recetas:`, `Plan:` or `Spec de P<N>:`.
- The author is the GitHub noreply address already set in this copy. Look at
  `git config user.email` before the first commit: it must end in `@users.noreply.github.com`.
- A builder never pushes.

## A copy of its own

After `git worktree`: `npm ci`, and set `user.email` if `git config user.email` does not give the
noreply address. Nothing else is needed: there is no database and no file with secrets.
The port of `dev` and `preview` is the variable `SITE_PORT` (`server.port` in `astro.config.mjs`,
43210 when it is not set).

## Running one test

Node 24 runs the tests by itself (`node:test`, `node:assert/strict`), TypeScript included: no other
test library.
On macOS every shell starts with `. ~/.nvm/nvm.sh && nvm use 24`: with the default Node, `npm run check` fails.

- Unit or contract, one file: `node --test tests/contract/<name>.test.ts`. A second.
- Integration, one file: it reads `dist/`, so
  `npm run build && node --test tests/integration/<name>.test.ts`. Under half a minute. Give it to
  `build.js` after `--` as ONE quoted word, so that the `&&` stays inside the command.
- One test of a file: `--test-name-pattern "<name>"` before the file.
- Browser: section below.

A criterion proven by a walk that the earlier slices of the build already made true (the order of the
page, nothing cut) gets no commit: walk it, change nothing, and say so in the report with what was seen.
`build.js covered` asks for a test command and does not apply to it.
To compare with the phase before: a full `git clone` (or `git worktree`) of `main` in the temporary folder, link
`node_modules` there, build it (from P7 on, a `git archive` or a shallow copy does not build: see "Gotchas"), serve both `dist/` folders (`python3 -m http.server`, each on a port of its own, stopped at the
end) and compare `getComputedStyle` of the same elements, leaving out the `--*` variables, which Tailwind
adds as new utilities are used.

Before each commit: `npm run check`. It does not cover how the page looks.
The same checks, faster, in one shell call: `npm run format:check` at the same time as
`npm run types && npm run build && npm test`, then `wait` for each and look at both exit codes. The
browser test builds `dist/` again: run it after them, never at the same time.
For a criterion proven by a walk: `npm run build`, `npm run preview` in the background, and look at
the page at 390 and 1440 px with the Chrome of this machine
(`C:/Program Files/Google/Chrome/Application/chrome.exe` on Windows,
`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome` on macOS; `--headless=new --screenshot=<file>
--window-size=1440,900 <url>`), captures in the temporary folder, never in the repository. Headless
Chrome does not make a window narrower than about 500 px: a 390 px capture taken with
`--window-size` is cut and proves nothing. Load the page in a 390 px iframe of a temporary local
page, or set the device size through the DevTools protocol. Stop the server you started when done.
Simpler than what follows, and with a true 390 px: a script in the temporary folder that imports the
`@playwright/test` installed here (link `node_modules` into that folder, or it is not found), with `channel: 'chrome'`. For the text size of the browser itself, launch it
with `--blink-settings=defaultFontSize=32`.
To check an anchor, the focus or the fixed header, use a short window (300 to 450 px high): when the
page fits the window nothing scrolls and a defect does not show.
A change to the scroll padding or margins is also checked with Page Down: no text may stay under the header.
Playwright's `click()` may scroll the page by itself when the target is in the fixed header: to measure
scroll positions use `page.mouse`.
What a capture cannot show (hover, computed colours, the font really painted, requests, focus) is read
through the DevTools protocol with the `WebSocket` of Node, no dependency: `Runtime.evaluate`,
`Input.dispatchMouseEvent`, `CSS.getPlatformFontsForNode`, `Network.enable`,
`Emulation.setDeviceMetricsOverride`. `CSS.getPlatformFontsForNode` may answer an empty list before
the first paint: take a capture first.

## Where tests go

- `tests/unit/`, `tests/integration/` (what the build generated), `tests/contract/` (the workflow
  and other configuration that an outside service reads), `tests/browser/`. File `<name>.test.ts`;
  browser `<name>.spec.ts`.
- An integration test reads the generated HTML as text, with regular expressions: no HTML parser is installed.
- `withSiteCopy` (`tests/integration/site-copy.ts`) gives a test a temporary copy of the site that links every folder but
  `src/`, `.git` included: what the build reads has to work there too, and only `src/` can be written. A build there
  takes about a second. Before a commit in the copy, remove its `.git` and run `git init`: it leads to the real
  repository. A test that uses it needs no `npm run build` first (`writing.test.ts`, whose `buildWritingWithPost`
  builds a site with the one post it is given).
- A test that runs `node --test` inside another removes `NODE_TEST_CONTEXT` from the environment, or the inner run
  reports nothing.
- `tests/integration/counters.test.ts` counts every `<li>` in the `main` of `/writing`
  as a publication, and reads the text of the section cards without their `aria-hidden` spans: another list
  there, or more text between the name and the number, breaks it. It also inserts a project in its copy of
  `src/data/projects.ts` after the literal line `export const projects: Project[] = [`: reshaping that file, or
  adding a required field to a project, means updating the test.
- `tests/integration/footer.test.ts` pins the email of the footer and where it may break. `pages.test.ts` needs
  that email on at least one page; it comes from `contactLinks` of `links.ts`.
- The IDs of the criteria repeat in every phase: a test name starts with its phase (`P5 C8: ...`).
- A contract test reads the YAML with a parser (`yaml`, a development dependency), not with regular
  expressions, and asserts the rule (which event, which branch, which job waits for which), not
  the text of the file.

## Rules a builder breaks by not knowing them

- Texts about the owner are copied from the CV by hand, word for word, never rewritten:
  `gh api repos/bettogamer/CV/contents/cv/CV.md -H "Accept: application/vnd.github.raw"`. That file
  carries a phone number: never write it anywhere here, not in a test, a commit or a report.
  The CV wraps its lines and ends each bold title with a full stop: to compare word for word, join the
  lines first; a title is shown as its spec quotes it.
  Many lines are copied with a throwaway script in the temporary folder, and compared with the CV after.
  A CV text with bold or code is kept as an HTML string with only `<strong>` and `<code>`, shown with
  `set:html` (`positions` in `resume.ts`).
- The colours are tokens of `global.css`; no hexadecimal in a component.
- A text size is written in rem, never in px (`text-[0.6875rem]`), so that it grows with the text of the visitor.
- Static HTML first: no JavaScript is sent unless a criterion needs it.
  A text that only a script shows goes in an empty element with `empty:hidden`: `projects.test.ts` rejects
  `hidden` in `main`. The text is still inside the inline script of the published HTML: a test that looks for it
  strips the scripts first.
- Every link and button works with the keyboard and shows its focus.
- A text link turns `hover:text-accent` under the mouse, as in `SiteFooter.astro`; no text is orange at rest.
- The code is in English; what a visitor reads is in English too until P15.

## The published PDF

The owner decided it (D1 and D31 of the spec of P4). The CV repository is cloned at `../CV`, branch `dev`.

- The only thing written there is an input of `cv/CV.typ`: `phone=false` leaves the phone out. Without
  it `make` keeps giving the PDFs of the applications. One local commit with that file alone, in the
  style of its `git log`; never a push, and nothing else of that repository is read or touched. If
  `cv/CV.typ` has changes of someone else, stop and say so.
- The file is generated into the temporary folder, never into `../CV/cv/`, with
  `typst compile --input compact=true --input phone=false cv/CV.typ <temp>/<name>.pdf` run from `../CV`,
  and copied to `public/cv/`. The PDFs that `../CV` already
  tracks carry the phone: they are never copied into this repository, not even for a moment. To see the
  check fail on a phone, use a copy of `dist/` in the temporary folder, or a PDF made there with an
  invented number.
- To prove that an input left the PDFs of the applications as they were, compile both before and after the
  edit into the temporary folder with the same `SOURCE_DATE_EPOCH`, and compare them with `cmp`.
- Look at its text and its links (`tel:`) before `git add`: the history is public.
- CI runs on Ubuntu without `pdftotext`: a test that reads the PDF uses a development dependency.

## The workflow

One file, `.github/workflows/deploy.yml`. The checks run on every pull request and on a push to
`main`; publishing happens only on a push to `main`, in a job that `needs` the checks. The checks
are `npm run check`, the same as here. What Astro's guide for GitHub Pages used on 2026-12-24:
`actions/checkout@v7`, `withastro/action@v6`, `actions/deploy-pages@v5`; read the guide again
(`https://docs.astro.build/en/guides/deploy/github/`) before changing it. `withastro/action` installs
and builds by itself: its `build-cmd` is `npm run check`, so what is published is the build that
passed. The repository needs Settings > Pages > Source on "GitHub Actions", once, by the owner.
The checkout needs `fetch-depth: 0`: the build reads the date of the last update from the whole history.

## The browser test

One per feature, in `tests/browser/<feature>.spec.ts`, with `@playwright/test` and
`channel: 'chrome'`, which uses the Chrome already installed: no browser is downloaded. It runs at
390 and 1440 px on `npm run preview` of a fresh build, on `SITE_PORT`. One file:
`npx playwright test tests/browser/<feature>.spec.ts`, with the full path: the name is a pattern, and `home.spec`
also runs `full-home.spec.ts`. The script is `test:browser`.
`playwright.config.ts` builds, starts `preview` and stops it: start nothing by hand, and leave the
port free. It builds and serves the sample build (`SAMPLE_POSTS`), so the literals say "Writing 2" and adding a post does
not change them; the site with no posts is read by `added-post.test.ts`. What a failed run leaves is in `.gitignore`, which Prettier reads too.
`home.spec.ts` clicks the h1 before pressing Tab, so that it starts after the header.
`home.spec.ts` also pins the content of `main` and its Tab order. Its snapshot only requires what it lists, in order: a
block added to the page gives no failure, so the slice that adds it updates the snapshot.
`navigation.spec.ts` pins the header path, the menu button at 320 px with the text at 200 %, the whole footer, and
the footer at 768 px, its narrowest window with three columns, with the text at 200 %. Its `P2 C2` test names the
last link of the `main` of the home page: changing the cards there breaks it, and `npm run check` does not show it. A phase that adds or
reorders navigation links updates its footer snapshot and its Shift+Tab count, and the exact link names of
`cv.spec.ts`, which also pins where "Projects" of the header goes.
The file of a new feature covers only the path that `home.spec.ts` and `navigation.spec.ts` do not walk
(`full-home.spec.ts`: the link of a project card out to its address, and the section cards at 320 px with the text at 200 %;
`section-cards.spec.ts`: from the home page to `/projects` and `/writing` by their cards, with the counters, the
navigation list and the two sample cards of `/writing` as literals, which a phase that adds a project, a publication or a
navigation entry updates; `cv.spec.ts`: from the header to `/cv`, one section, the header there and back, the
download of the PDF, and the width of the page with the text at 200 %; `projects.spec.ts`: from the home page to
`/projects`, the two filters combined with the mouse and the keyboard, the notice when nothing matches, and the
reload; its counts and card names are literals, so a phase that adds a project or changes its status updates it;
`writing.spec.ts`: from "All writing" to `/writing`, the filter with the mouse and the keyboard, the links of the cards
and the reload; its literals change with `tests/sample-posts/` and with the articles of P13).
`sharing.spec.ts` walks what a crawler reads: robots.txt, the map, the head of each page, its image and the icons,
with the public addresses answered by the local preview. Its literals (`sharedPages` and the person data) are
updated by a phase that adds a page or changes a title, a description, a profile or the job title. Its description of
`/writing` is the one with posts; the one without them is only in `writing.test.ts`.
In a page that uses `page.route`, Playwright aborts a request for `/favicon.ico`: ask with `page.request.get`.
A test that follows a link out of the site answers that address itself with `page.route`: no test needs
the network, and none proves that an outside address responds.
`getByRole` does not see the links of the phone menu while it is closed: a script that looks for one
before opening the menu passes `includeHidden: true`.
`getByRole` with a string as the name matches any name that contains it ("GitHub" also finds a card whose
text says "GitHub Action"): give the name of a card as a pattern anchored at its start, `/^GitHub/`.
A browser test closes the build, so `build.js red` and `green` do not apply to it. They do take a criterion
marked `walk` when a finding of the walk gets a test.
To see a browser test fail without touching the product: a `git clone` in the temporary folder, `node_modules`
linked and its own `SITE_PORT`.

## Never

- Push, create a repository, turn on Pages or change anything on GitHub: that is the owner's.
- Write to the CV repository, or bring here anything of it other than the text of the CV and the PDF
  without the phone. The one exception is the section "The published PDF".
- Copy files or content of poteto.fyi, or read its raw HTML: it is measured and captured with Playwright.

## Gotchas

- The build reads the full git history (`src/data/last-update.ts`): in a shallow copy, or a folder without
  history, it stops and says why.
- `html { font-size: 200% }` leaves the breakpoints where they are; the font size of the browser moves them too
  (the menu button shows at 1440 px).
- On macOS the shell is zsh: quote an address of `gh api` that carries `?ref=`.
- An arrow inside a `font-mono` line comes out smaller than the others: give it `font-sans` (`SectionCard.astro`).
- A `<wbr>`, or any element, inside an `inline-flex` link becomes a flex item of its own: wrap the text in one
  `<span>` (`SiteFooter.astro`).
- Comparing `scrollHeight` with `clientHeight` reports the h1 as cut from 640 px up: a false alarm, its
  glyphs are taller than the line. Look at the capture.
- On macOS: Node 24 comes from nvm and is not the default there, so each shell starts with
  `. ~/.nvm/nvm.sh && nvm use 24`; Chrome is `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.
- Run by an agent on macOS or Linux, `npm run preview` goes to the background by itself and keeps the
  port: stop it with `npm run preview -- stop`. `npm run preview -- --ignore-lock` stays in the foreground.
- Astro drops the line break between a text and the `<span>` after it, so an "↗" sticks to its word: put
  both in `flex items-center gap-1`, as `ProjectDetailCard.astro` does. Where the two must sit on one baseline,
  write the space, `{value}{' '}`, as `SiteHeader.astro` does.
- `astro build` writes `/cv/index.html`, so `Astro.url.pathname` may be `/cv/` there and `/cv` in `dev`, and
  GitHub Pages sends `/cv` to `/cv/`. What compares the current address is looked at in the built page.
  `SiteHeader.astro` already drops that slash: a new page only needs its line in `navigationLinks`, written
  without it.
- To walk on another port: `npx astro preview --port <n> --ignore-lock`, stopped at the end.
- `wrap-break-word` does nothing inside a `grid` with no declared columns, whose column grows to the longest
  word: a list of cards declares `grid-cols-1`. Real text can hide it, so "long words break" is walked with
  an invented long word.
- `typescript` without a version installs 7, which `@astrojs/check` rejects.
- A full-page Playwright capture taken after changing the page can repeat its top: measure the DOM as well.
- npmjs.com and curseforge.com answer 403 to `curl`: it does not mean that a link is broken.
- `aria-pressed` in a `.astro` file takes a boolean: `String(...)` fails the type check.
- `astro check` without `@astrojs/check` asks a question and ends with code 0: not a pass.
- `preview` answers on `localhost` only (IPv6), not on `127.0.0.1`. Wait until it answers before
  opening Chrome.
- Prettier is configured in `.prettierrc.json`; for Tailwind 4 its plugin needs `tailwindStylesheet`
  pointing at `global.css`.
- `npm audit` names 5 vulnerabilities in the chain of `svgo`, which Astro brings. Known since
  2026-12-24, and its only fix downgrades Astro to 5: not applied.
- `tests/integration/pages.test.ts` already looks for phones and other emails in every generated page:
  a later phase does not write another. Its phone pattern skips full dates written `YYYY-MM-DD`. Its C8 test reads every PDF of
  `dist/` with `pdfjs-dist` and the same pattern. The pattern misses a number whose separators are written `&nbsp;`.
  A post whose text has an email, or 7 to 15 digits together or split by separators, fails its `C5` tests: it is the
  privacy guard, not a defect.
