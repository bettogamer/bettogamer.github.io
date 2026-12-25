---
name: pr-sitio
description: How a change of the personal site (bettogamer.github.io) is delivered, the remote and the base of its pull request, how the title is written, how it is merged, what to look at after the merge and what stays with the owner. Read by the open-pr skill of bstack.
---

# Deliver the personal site

Written for an agent that has never seen this application and reads this in the middle of a task.

## Where it goes

`--remote origin --base main`. The repository is `bettogamer/bettogamer.github.io`, public, not a fork.
`gh` has to be on the account `bettogamer` (`gh auth status`).

## The first delivery (P1 only)

The repository does not exist on GitHub until then. Creating it, pushing and turning on Pages make
things public: each one waits for the owner's yes, given in that moment. In this order:

1. Look once more for anything private in the whole history, not only in the files of today:
   `git log --all -p`. After the push it cannot be taken back.
2. `gh repo create bettogamer/bettogamer.github.io --public --source . --remote origin`, without `--push`.
3. `git push origin main`. `main` has no workflow yet, so nothing is published.
4. Pages on, with GitHub Actions as its source:
   `gh api -X POST repos/bettogamer/bettogamer.github.io/pages -f build_type=workflow`.
   Check: `gh api repos/bettogamer/bettogamer.github.io/pages --jq .build_type` says `workflow`.
5. The pull request, as any other.

## The title

In Spanish, one plain sentence about what changes for the visitor, with no prefix and no attribution, as
the commits: `La portada mínima, publicada en bettogamer.github.io`.

## The merge

`merge`: the commits of a change are one per slice and tell how it was built. Only the owner asks for it.

## After the merge

A push to `main` runs `.github/workflows/deploy.yml`: `check`, then `deploy`. To see it end:
`gh run list --branch main --limit 1`, then `gh run watch <id> --exit-status`. Then the page has to
answer with the new content: `curl -s https://bettogamer.github.io/ | grep -o "<title>.*</title>"`. The
first time (2026-12-25) the run took about one minute and the page answered right after it.
Then `git switch main`, `git pull`, and delete the local and the remote branch.

## When what is deployed breaks

- What it says: `gh run view <id> --log-failed`. A static site has no other logs and no data.
- When a check fails nothing is published and the earlier version stays.
- Back: `git revert -m 1 <merge commit>` on a branch, and its pull request; merging it publishes the
  earlier page. There is nothing to restore from a backup.

## What stays with the owner

The merge, and looking at the public address on their phone and computer for the verdict of the phase.

## Never

- `git push --force` to `main`, once it is on GitHub.
- The repository `bettogamer/CV`, and any other account of `gh`.
