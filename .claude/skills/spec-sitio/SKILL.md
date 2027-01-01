---
name: spec-sitio
description: How a change to the personal site (bettogamer.github.io) is defined before it is built - where specs live, which sources say what the site must do, who decides what, and the words of the domain. Read by the write-spec skill of bstack before an interview.
---

# Define the personal site

## Where specs live

`docs/specs/<phase>-<slug>.md` in this repository (`p1-portada-minima.md`), written in Spanish. The
line `Phase: P1` under `Spec:` ties a spec to the plan. The code is in this same repository.

## Sources

1. `docs/plan/plan-sitio-del-trabajo.md`: the plan in force, from P7 on. Read a phase with
   `phase.js open P<n>`, and "Decisiones" for what is settled (D14 on). The plan before it,
   `docs/plan/plan-sitio-personal.md`, built P1 to P6: read its "Referencia" for colours and measures
   and its "Decisiones" for D1 to D13, of which D1 and D3 no longer hold.
2. `docs/adr/`: why the site is built the way it is.
3. The CV, for every fact and text about the owner: `cv/CV.md` of the private repository
   `bettogamer/CV`, branch `dev`:
   `gh api repos/bettogamer/CV/contents/cv/CV.md -H "Accept: application/vnd.github.raw"`.
   Texts are copied by hand. When the site and the CV disagree, the CV wins.
4. `https://poteto.fyi/`, for the look only. Its files and its content are never copied.

Nothing else of the CV repository is read into this one or quoted here.

## Who decides

The owner decides everything a visitor sees and everything that goes public. There is no client.

## Words

- **Portada**: the page at `/`. **La referencia**: poteto.fyi.
- The site speaks English at the root; Spanish goes under `/es/`, from phase P15.

## Every change

- Two readers: a recruiter or company, and a developer of the community. Nobody signs in, so there
  are no permissions to name.
- Sizes: phone 390 px and computer 1440 px wide.
- Everything works with the keyboard alone, with the focus visible.
- Static output: no server, no web fonts, no dark mode, no animations.
- The repository and its whole history are public: no phone number and no private address, in the
  site, in the docs or in a commit. Commits use the GitHub noreply address.

## Gotchas

- The CV carries a phone number in its header. It never comes here, not even as the example of a test.
- The public address changes only after a merge to `main`, so no walk before the pull request can see
  it: the owner looks at it afterwards.
- TypeScript stays on 6 while `@astrojs/check` does not accept 7.
