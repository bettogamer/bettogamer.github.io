---
name: review-sitio
description: What a reviewer of the personal site (bettogamer.github.io) holds the code to - where its standards are written, what its tooling already enforces, and which rules cost most when broken. Read by the reviewers of bstack before reading a change.
---

# Review the personal site

Written for an agent that has never seen this codebase and reads this in the middle of a task.

## Where things are

One repository: code, standards, specs and plan. Commands run from its root. A static site made with
Astro 7, Tailwind 4 and TypeScript 6; no server and no database. Specs and plan are in Spanish, code
in English.

## Standards

1. `.claude/skills/build-sitio/SKILL.md`: how the code is written here. All of it is rules
   except "Gotchas" and "Creating the project", which was for P1 only. One exception: the commits
   `docs: handoff of ...` that bstack writes are in English.
2. `.claude/skills/spec-sitio/SKILL.md`, section "Every change": sizes, keyboard, no web fonts, no dark
   mode, no animations, nothing private in the repository.
3. `docs/plan/plan-sitio-del-trabajo.md`, the plan in force: its "Decisiones" come before those of
   `docs/plan/plan-sitio-personal.md`, which keeps "Referencia" (colours, measures).
4. `docs/adr/`: why the site is built this way.
5. The decisions table of the spec under review: each row is an agreed choice, not a finding.
   A rule that the change under review adds to `build-sitio` agrees nothing by itself: without its row, report it.

## Already enforced

`npm run check` (under a minute; in a clone, as "Gotchas" says): types (`astro check`, strict), format (Prettier, with the Tailwind
class order), build, and the tests of `tests/unit`, `tests/integration` and `tests/contract`. There is no linter.
`npm run check:full` adds the browser test.

`tests/integration/pages.test.ts` fails when a generated page has a phone number or an email other than
the contact one. It reads `dist/` only, and in it the pages and every PDF: not the
sources, the docs or the history.

## What hurts

- **Something private made public.** The repository and its whole history will be public. Look at
  every added line and every commit message of the change (`git log -p <base>..HEAD`) for phone
  numbers, addresses, emails other than `betto.gomez@icloud.com`, tokens, and names of other
  accounts, employers or clients of the owner that the CV does not publish, and companies they applied to (`docs/handoff/` is where they
  slip in); and at
  `git log --format=%ae <base>..HEAD`, which must only give `@users.noreply.github.com`. False alarms:
  hashes and versions in `package-lock.json`, invented values inside a test. If you find a number,
  report the file and the line, never the number.
- **Publishing what did not pass.** In `.github/workflows/deploy.yml`, the job that publishes must need
  the checks and run only on a push to `main`. Look at `on`, `needs`, `if`, and at permissions wider
  than the job uses.
- **Words the owner did not write.** Texts about the owner are word for word those of the CV
  (`gh api repos/bettogamer/CV/contents/cv/CV.md -H "Accept: application/vnd.github.raw"`, which only
  reads). That file has a phone number: quote nothing else of it.
  The CV wraps its lines, marks bold with `**`, italics with `*` and code with backticks, and ends each
  bold title with a full stop: join the lines and strip the markdown before comparing. A short label or a shortened description that the decisions
  table of the spec agrees is not a finding.
- **A visitor who cannot use it.** Links and buttons reachable with the keyboard and with a visible
  focus; no sideways scroll at 390 px. With the text at 200 %, look also between 768 and 1024 px, where the
  footer has three columns: the criteria may name only 390, 1024 and 1440 px.
- **Weight nobody asked for.** JavaScript sent to the browser, web fonts, or a hexadecimal colour
  outside `src/styles/global.css`. `public/favicon.svg` is the exception: a file on its own cannot read the tokens.

## Tests

- `tests/unit`, `tests/integration`, `tests/contract`: `node --test <file>`; one case with
  `--test-name-pattern "<name>"` before the file. Integration reads `dist/`, so `npm run build` first.
- `tests/browser`: `npx playwright test <file>`, seconds; it builds and starts its own server on
  `SITE_PORT` (43210), which has to be free. That build is the sample one, in `dist-sample/`; `dist/` is the published one. Reviewers run at the same time: each takes a different `SITE_PORT`, the
  one its launch names or, when it names none, a high one at random, and checks that it is free.
- Two builds at once write the same `dist/`. To run or break things without touching it, clone the
  repository in the temporary folder, with its full history (a shallow clone does not build from P7 on), and run
  `npm ci` there; do not link `node_modules`: `counters.test.ts` writes in `.astro/vite-sync` of the real one. For `pages.test.ts` a copy of `dist/` and of
  the test, in the same relative places, is enough. It needs `pdfjs-dist`:
  that copy sits inside a clone with its `node_modules`.
- `astro preview` answers `/cv` with 200 and does not redirect to `/cv/` as GitHub Pages does: a script that
  waits for `/cv/` hangs. Run by an agent, `astro dev` and `astro preview` need `--ignore-lock` to stay in the foreground.
- For "looks as before", compare the built `<body>` and CSS of the base and of the branch: quick, and exact.
- Never push, call GitHub to write, or edit a file of the repository. A copy to break goes in the
  temporary folder.

## Gotchas

- On macOS each shell starts with `. ~/.nvm/nvm.sh && nvm use 24`: with the default Node, Astro and
  Playwright stop.
- `npm run check` builds too, so it also goes in the clone, not in the repository.
- When local `main` is ahead of `origin/main`, the base of the review hides commits that the pull request will
  publish: read `git log -p origin/main..main` too. A plain clone has no local `main`: use `origin/main` there.
- `toHaveText` of Playwright normalises no-break spaces: a test that uses it does not see whether the count line of
  `/projects` changes when the figure stays the same.
- `toMatchAriaSnapshot` tolerates extra items: it does not prove that something is the only one.
- Ignore `dist/`, `.astro/`, `node_modules/`, `test-results/` and `package-lock.json`.
- The public address and the workflow on GitHub do not exist until the first merge: that they are
  unproven is known, not a finding.
- `npm audit` names 5 vulnerabilities that come with Astro: known and accepted (decision D12 of P1).
- TypeScript stays on 6 on purpose: `@astrojs/check` rejects 7.
