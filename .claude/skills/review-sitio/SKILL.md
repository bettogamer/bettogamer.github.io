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

1. `.claude/skills/build-sitio/SKILL.md`: how the code is written here. "Layout", "Where tests go",
   "Rules a builder breaks by not knowing them", "The workflow" and "Never" are rules.
2. `.claude/skills/spec-sitio/SKILL.md`, section "Every change": sizes, keyboard, no web fonts, no dark
   mode, no animations, nothing private in the repository.
3. `docs/plan/plan-sitio-personal.md`, sections "Referencia" (colours, measures) and "Decisiones".
4. `docs/adr/`: why the site is built this way.
5. The decisions table of the spec under review: each row is an agreed choice, not a finding.

## Already enforced

`npm run check` (under a minute): types (`astro check`, strict), format (Prettier, with the Tailwind
class order), build, and the tests of `tests/integration` and `tests/contract`. There is no linter.
`npm run check:full` adds the browser test.

`tests/integration/pages.test.ts` fails when a generated page has a phone number or an email other than
the contact one. It reads `dist/` only: not the sources, the docs, the PDF or the history.

## What hurts

- **Something private made public.** The repository and its whole history will be public. Look at
  every added line and every commit message of the change (`git log -p <base>..HEAD`) for phone
  numbers, addresses, emails other than `betto.gomez@icloud.com`, and tokens; and at
  `git log --format=%ae <base>..HEAD`, which must only give `@users.noreply.github.com`. False alarms:
  hashes and versions in `package-lock.json`, invented values inside a test. If you find a number,
  report the file and the line, never the number.
- **Publishing what did not pass.** In `.github/workflows/deploy.yml`, the job that publishes must need
  the checks and run only on a push to `main`. Look at `on`, `needs`, `if`, and at permissions wider
  than the job uses.
- **Words the owner did not write.** Texts about the owner are word for word those of the CV
  (`gh api repos/bettogamer/CV/contents/cv/CV.md -H "Accept: application/vnd.github.raw"`, which only
  reads). That file has a phone number: quote nothing else of it.
- **A visitor who cannot use it.** Links and buttons reachable with the keyboard and with a visible
  focus; no sideways scroll at 390 px.
- **Weight nobody asked for.** JavaScript sent to the browser, web fonts, or a hexadecimal colour
  outside `src/styles/global.css`.

## Tests

- `tests/unit`, `tests/integration`, `tests/contract`: `node --test <file>`; one case with
  `--test-name-pattern "<name>"` before the file. Integration reads `dist/`, so `npm run build` first.
- `tests/browser`: `npx playwright test <file>`, seconds; it builds and starts its own server on
  `SITE_PORT` (43210), which has to be free. Reviewers run at the same time: set another `SITE_PORT`.
- Two builds at once write the same `dist/`. If a run fails on missing files, run it again alone.
- Never push, call GitHub to write, or edit a file of the repository. A copy to break goes in the
  temporary folder.

## Gotchas

- Ignore `dist/`, `.astro/`, `node_modules/`, `test-results/` and `package-lock.json`.
- The public address and the workflow on GitHub do not exist until the first merge: that they are
  unproven is known, not a finding.
- `npm audit` names 5 vulnerabilities that come with Astro: known and accepted (decision D12 of P1).
- TypeScript stays on 6 on purpose: `@astrojs/check` rejects 7.
