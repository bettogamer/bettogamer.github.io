---
name: proof-sitio
description: How to launch, drive and clean up the personal site (bettogamer.github.io) to prove a change works in the running site. Read by the acceptance-tester of bstack before a walk.
---

# Walk the personal site

Written for an agent that has never seen this application and reads this in the middle of a task.

A static site made with Astro: no server of its own, no database, no users, no roles. What a visitor
touches is the generated pages in a browser. The public address only changes after a merge to `main`:
a walk looks at the local copy of what would be published.

## Launch

From the root of the repository, with Node 24 (`npm ci` first when there is no `node_modules/`). On macOS
it is not the default: each shell starts with `. ~/.nvm/nvm.sh && nvm use 24`. With another Node the build
stops and leaves the old `dist/` in place: look at its exit code before serving. Do not pipe `nvm use 24`
(`| tail`): it would change Node only in the subshell.

1. `npm run build`: writes `dist/`. Seconds.
2. `npm run preview` in the background: serves `dist/` on `http://localhost:<SITE_PORT>`, 43210 when the
   variable is not set. Keep its task or process id. Run by an agent on macOS or Linux it detaches: the
   task ends with code 0 and the server goes on. That one is stopped with `npm run preview -- stop`.

Usable when `curl -s -o /dev/null -w "%{http_code}" http://localhost:43210/` answers 200. Always walk
`preview`, never `npm run dev`, which adds its own scripts and toolbar to the page.

## Doctor

- The port has to be free before the launch: `netstat -ano | grep LISTENING | grep :43210`
  on Windows, `lsof -nP -iTCP:43210 -sTCP:LISTEN` on macOS. If something
  listens there it is not yours: do not stop it, launch with another `SITE_PORT`.
- After the launch, `curl -s http://localhost:43210/` must be the same as `dist/index.html`. If not, an
  old build is served: stop yours, build and launch again.
- A second instance can run beside this one with another `SITE_PORT`, but both read the same `dist/`.
- A criterion that names the sample build (the one with posts) needs `SAMPLE_POSTS=1` in the build and in the preview,
  and lives in `dist-sample/`. Both builds can be served at once: `SAMPLE_POSTS=1 npx astro preview --port 43210
  --ignore-lock` and `npx astro preview --port 43211 --ignore-lock`. So started they stay in the foreground: stop each
  by its process id.

## Drive

With `@playwright/test`, already installed, and the Chrome of this machine (`channel: 'chrome'`; no
browser is downloaded). `tests/browser/home.spec.ts` shows the style. For a walk, a script is simpler
than a test: a temporary `walk.tmp.mjs` in the root of the repository (from another folder Node does not
find the package), run with `node walk.tmp.mjs`:

```js
import { chromium } from '@playwright/test';
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto('http://localhost:43210/');
```

- Viewports: `phone` 390x844 and `desktop` 1440x900. Every criterion a visitor sees, at both.
- Handles: roles and names (`getByRole('link', { name: 'LinkedIn' })`), not classes.
- For every walk: the keyboard alone (Tab, Shift+Tab, Enter) with the focus visible; no sideways scroll
  (`scrollWidth` equal to `clientWidth`); no error in the console, on the first load
  either; the list of requests.
- Text at 200 %, at 320 and 390 px: a persistent profile of Chrome with the preference
  `webkit.webprefs.default_font_size: 32`, or any Chrome launched with `--blink-settings=defaultFontSize=32`. It moves the breakpoints too: the menu button shows up to 1440 px. A
  criterion about the header links from 1024 px is also walked with `html { font-size: 200% }`, which does not.
- Colours: `getComputedStyle`, with the mouse on the element for the hover. The font really painted:
  `CSS.getPlatformFontsForNode` through `page.context().newCDPSession(page)`.
- The tab icon: Playwright captures the page, not the tab strip. Open a visible Chrome (`headless: false`)
  and capture only its window with `screencapture -l <window id>` (macOS); the id comes from a small Swift
  program over `CGWindowListCopyWindowInfo`, filtered by the process id of that Chrome. For a light and a dark
  strip, set `browser.theme.color_scheme` and `browser.theme.color_scheme2` (1 light, 2 dark) in the
  `Preferences` of a throwaway profile; `--force-dark-mode` does not give both. That window does not go under
  500 px wide: use it so for `phone`, and say in the report that no phone browser was seen. A headless Chrome may never ask for the favicon: look for its 404
  in the console of the visible one.
- A link to another site: click it and read the address the browser asks for (`page.route` can answer in
  place of the site, which is what to do with LinkedIn: it refuses automatic visits with a 999 and that
  is not a failure of ours; npm and CurseForge refuse them too, with a 403 or a challenge: check the
  address asked for, and say in the report that their pages were not seen). A `mailto:` opens a program of the machine: do not open it: with
  `page.addInitScript`, a click listener that keeps the `href` and calls `preventDefault` gives the
  address, and say in the report that no mail program was seen opening.
- The "Updated" date, when the last commit of `src/` or `public/` is from the day of the build, proves nothing by
  itself: build a full clone with that commit backdated and a later commit that touches only `docs/`.
- Texts about the owner are compared with the CV, word for word:
  `gh api repos/bettogamer/CV/contents/cv/CV.md -H "Accept: application/vnd.github.raw"`. That file has a
  phone number: never write it in the report or in the evidence.
  It breaks sentences over several lines: join the white space on both sides before comparing, and take
  the optional hyphens (U+00AD) out of the page, which the title of `/cv` has. The label of a "Stack"
  line is bold too and sits inside the `li` of its position: leave it out when reading the bold of the
  achievements.
- The downloaded PDF: `pdfinfo` (pages, size), `pdfinfo -url` (its links), `pdftotext` (its text) and
  `pdftoppm -png` (its pages as images), on this Mac.

## Evidence

In the folder `proof.js start` gives. For each criterion and viewport: a screenshot of the whole page
after the action (`fullPage: true`), named `<criterion>-<viewport>.png` (a criterion that
does not depend on the window, as the share images and the map, is named by what it shows:
`C10-share-home.png`, `C10-meta.txt`); and, for what an image does not
show (addresses, computed colours, fonts, requests, HTTP codes), a text file with the values read. The
pages are short: the images can be opened as they are, except `/cv` with the text at 200 %. A capture
taller than 16384 px repeats the top of the page from there on: take it in pieces, one window high.
A criterion about the edge of the window (a focus outline, something under the header) needs a capture of
the window, without `fullPage`: one of the whole page does not show where the window ends.

## Cleanup

- Close the browser and stop the `preview` you started, by its id. On Windows, stopping `npm` can leave
  its child `node` listening: look at the port again, and stop the process that listens only if it is
  the one you launched.
- Delete `walk.tmp.mjs`. `dist/` stays (git ignores it). The evidence folder stays.
- `git status` must read as it did before.

## Gotchas

- After `mouse.wheel`, wait until `scrollY` stops changing, and do not scroll past the end: on macOS the
  bounce moves the header in the capture and gives false positions.
- `preview` answers on `localhost` (IPv6), not on `127.0.0.1`.
- `chrome.exe --headless --window-size=390,...` does not go under 500 px wide: use the viewport of
  Playwright, which does.
- That a route which does not exist answers with the page of Astro or an empty one is right: the site
  has no error page of its own yet. Look at the HTTP code.
- After a click on a link that leaves the site, wait with `page.waitForURL` before reading the address:
  on the first response it is still `localhost`.
- What a criterion says "stays as in" an earlier phase is compared with the published site
  (`https://bettogamer.github.io`), which holds that phase until the merge. Ask it with the trailing slash (`/cv/`):
  without it, it answers 301. Compare computed values
  (text, size, colour, font), not captures of one element: the grid and the lines beside it get into the
  crop. Compare them property by property, by name: joined into one string, every state reads as different.
  After the merge the published site is the change itself: build the commit before it instead, as
  `.claude/skills/build-sitio/SKILL.md` says.
- A capture of an element taller than the window shows the sticky header across it: not a fault of the page.
- The Back button cannot be judged with Playwright: its Chrome keeps no pages in the back/forward cache, so
  the page loads again, while the Chrome of a visitor may bring it back as it was left. Say so in the report.
- The cards of `/projects` have `li` elements inside: `main li` matches more than the cards. Count only the
  direct children of the grid.
- A capture of the whole page taken while scrolled draws the sticky header out of place: go back to
  `scrollY` 0 first, also after a reload, which keeps the scroll.
- That a live region is announced again is checked with a `MutationObserver` on `main [role=status]`: the text
  changes even when the figure does not. What a screen reader says is not seen: say so in the report.
- ImageMagick is not installed on the Mac: to see several captures shrunk together, tile them in a page of Chrome.
- The accessibility tree of a part of the page is `locator.ariaSnapshot()`.
