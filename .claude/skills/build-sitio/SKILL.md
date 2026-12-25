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
  Tailwind and the colours, once, as `@theme` tokens.
- `src/components/`: the parts of a page, in PascalCase. The header and the footer live
  in `PageLayout`.
- A block of a page is a `<section>` with its own container inside, the same as the header
  (`mx-auto max-w-6xl px-4 sm:px-6`): `<main>` has no width or padding.
- `src/data/site.ts`: the links and the arrow that more than one part of a page uses.
- `src/content/` or `src/data/`: the texts a visitor reads that more than one place uses.
- `astro.config.mjs`: `site: 'https://bettogamer.github.io'` and no `base`. `i18n` lists only the
  languages that exist, English at the root with no prefix.
- `.github/workflows/`: the checks and the deploy. `tests/`: the tests.

These are created by the first slice that needs them.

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

- Unit or contract, one file: `node --test tests/contract/<name>.test.ts`. A second.
- Integration, one file: it reads `dist/`, so
  `npm run build && node --test tests/integration/<name>.test.ts`. Under half a minute. Give it to
  `build.js` after `--` as ONE quoted word, so that the `&&` stays inside the command.
- One test of a file: `--test-name-pattern "<name>"` before the file.
- Browser: section below.

Before each commit: `npm run check`. It does not cover how the page looks.
For a criterion proven by a walk: `npm run build`, `npm run preview` in the background, and look at
the page at 390 and 1440 px with the Chrome of this machine
(`C:/Program Files/Google/Chrome/Application/chrome.exe`, `--headless=new --screenshot=<file>
--window-size=1440,900 <url>`), captures in the temporary folder, never in the repository. Headless
Chrome does not make a window narrower than about 500 px: a 390 px capture taken with
`--window-size` is cut and proves nothing. Load the page in a 390 px iframe of a temporary local
page, or set the device size through the DevTools protocol. Stop the server you started when done.
In Git Bash, stopping the shell of `npx astro preview` leaves its `node` listening: look for it by the
port, confirm it is yours and stop that one.
Give captures an absolute path, and scroll to the top before a `fullPage` one: the header is
painted where it was.
To look at scrolling, use a short window too (1440x500): in a tall one the home may fit whole.
The shortest way to do all of this: a throwaway script in the temporary folder with the installed
`@playwright/test` and `channel: 'chrome'` (viewport, hover, focus, computed styles, captures).
What a capture cannot show (hover, computed colours, the font really painted, requests, focus) is read
through the DevTools protocol with the `WebSocket` of Node, no dependency: `Runtime.evaluate`,
`Input.dispatchMouseEvent`, `CSS.getPlatformFontsForNode`, `Network.enable`,
`Emulation.setDeviceMetricsOverride`.

## Where tests go

- `tests/unit/`, `tests/integration/` (what the build generated), `tests/contract/` (the workflow
  and other configuration that an outside service reads), `tests/browser/`. File `<name>.test.ts`;
  browser `<name>.spec.ts`.
- A contract test reads the YAML with a parser (`yaml`, a development dependency), not with regular
  expressions, and asserts the rule (which event, which branch, which job waits for which), not
  the text of the file.

## Rules a builder breaks by not knowing them

- Texts about the owner are copied from the CV by hand, word for word, never rewritten:
  `gh api repos/bettogamer/CV/contents/cv/CV.md -H "Accept: application/vnd.github.raw"`. That file
  carries a phone number: never write it anywhere here, not in a test, a commit or a report.
- The colours are tokens of `global.css`; no hexadecimal in a component.
- Static HTML first: no JavaScript is sent unless a criterion needs it.
- Every link and button works with the keyboard and shows its focus.
- The code is in English; what a visitor reads is in English too until P7.

## The workflow

One file, `.github/workflows/deploy.yml`. The checks run on every pull request and on a push to
`main`; publishing happens only on a push to `main`, in a job that `needs` the checks. The checks
are `npm run check`, the same as here. What Astro's guide for GitHub Pages used on 2026-12-24:
`actions/checkout@v7`, `withastro/action@v6`, `actions/deploy-pages@v5`; read the guide again
(`https://docs.astro.build/en/guides/deploy/github/`) before changing it. `withastro/action` installs
and builds by itself: its `build-cmd` is `npm run check`, so what is published is the build that
passed. The repository needs Settings > Pages > Source on "GitHub Actions", once, by the owner.

## The browser test

One per feature, in `tests/browser/<feature>.spec.ts`, with `@playwright/test` and
`channel: 'chrome'`, which uses the Chrome already installed: no browser is downloaded. It runs at
390 and 1440 px on `npm run preview` of a fresh build, on `SITE_PORT`. One file:
`npx playwright test tests/browser/<feature>.spec.ts`. The script is `test:browser`.
`playwright.config.ts` builds, starts `preview` and stops it: start nothing by hand, and leave the
port free. What a failed run leaves is in `.gitignore`, which Prettier reads too.
`home.spec.ts` clicks the h1 before pressing Tab, so that the links of the header do not count.
It holds a snapshot of `<main>`: a slice that changes the content of the home updates it, and runs
`npm run check:full`, because `check` does not run it.
From `/#contact`, "Home" loads the page again: a test waits for the URL and the load before it measures.
`navigation.spec.ts` uses a window 500 px high, so that Contact starts out of view.

## Never

- Push, create a repository, turn on Pages or change anything on GitHub: that is the owner's.
- Write to the CV repository, or bring here anything of it other than the text of the CV.
- Copy files or content of poteto.fyi.

## Gotchas

- The room for the fixed header is a `scroll-margin-top` on the links of `main` and `footer`, in `global.css`,
  with a second value while the phone menu is open. Never `scroll-padding` on `<html>`: it moves the page when
  the focus goes to the header. A new section that is an anchor carries `scroll-mt-16`; a button or a form field
  in `main` is added to the rule of the links. Both are `rem` plus `px`, because the header grows with the text
  of the browser: `Page.setFontSizes` (DevTools protocol) sets that size in a test. The second value depends on the number of links in the menu: a phase that adds one raises it, or a focused link
  ends up under the header.
- Astro drops the space between `{label}` and a following `{condition && <span>}`: put it inside the span.
- `element.hidden` is typed `boolean | 'until-found'`: `astro check` rejects it where a boolean goes.
- A bare "↗" is painted as a blue emoji on Windows and iOS: use `externalArrow` of `src/data/site.ts`.
- A focus outline takes the colour of the text: on a black element it needs `outline-ink` to be seen.
- `typescript` without a version installs 7, which `@astrojs/check` rejects.
- `astro check` without `@astrojs/check` asks a question and ends with code 0: not a pass.
- `preview` answers on `localhost` only (IPv6), not on `127.0.0.1`. Wait until it answers before
  opening Chrome.
- Prettier is configured in `.prettierrc.json`; for Tailwind 4 its plugin needs `tailwindStylesheet`
  pointing at `global.css`.
- `npm audit` names 5 vulnerabilities in the chain of `svgo`, which Astro brings. Known since
  2026-12-24, and its only fix downgrades Astro to 5: not applied.
- `tests/integration/pages.test.ts` already looks for phones and other emails in every generated page:
  a later phase does not write another. It takes a full date in digits (`2026-12-24`) for a phone, also in a
  `datetime` attribute: the phase that shows dates adjusts the pattern. It does not read a PDF, and it
  misses a number whose separators are written `&nbsp;`.
