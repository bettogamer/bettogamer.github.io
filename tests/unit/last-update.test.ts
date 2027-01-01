import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { readLastUpdate } from '../../src/data/last-update.ts';

const folder = mkdtempSync(join(tmpdir(), 'site-last-update-'));
after(() => rmSync(folder, { recursive: true, force: true }));

/** A repository with one commit per entry, each changing one file on its day. */
function createRepository(
  name: string,
  commits: [day: string, file: string][],
) {
  const repository = join(folder, name);
  mkdirSync(repository);
  const git = (args: string[], date = '') =>
    execFileSync('git', args, {
      cwd: repository,
      stdio: 'pipe',
      env: {
        ...process.env,
        GIT_AUTHOR_DATE: date,
        GIT_COMMITTER_DATE: date,
      },
    });
  git(['init']);
  for (const [day, file] of commits) {
    mkdirSync(dirname(join(repository, file)), { recursive: true });
    writeFileSync(join(repository, file), day);
    git(['add', '.']);
    git(
      [
        ...['-c', 'user.name=Test', '-c', 'user.email=test@example.com'],
        ...['-c', 'commit.gpgsign=false', 'commit', '-m', `Change ${file}`],
      ],
      `${day}T12:00:00-04:00`,
    );
  }
  return repository;
}

test('P7 C3: a commit that only touches documentation, tests or recipes does not move the date', () => {
  const repository = createRepository('documented', [
    ['2026-12-24', 'src/pages/index.astro'],
    ['2026-12-25', 'public/favicon.svg'],
    ['2026-12-26', 'docs/plan.md'],
    ['2026-12-27', 'tests/unit/some.test.ts'],
    ['2026-12-28', '.claude/skills/build-sitio/SKILL.md'],
  ]);
  assert.equal(readLastUpdate(repository), '2026-12-25');
});

test('P7 C3: a copy with a single commit of the history stops the build and says why', () => {
  const repository = createRepository('complete', [
    ['2026-12-25', 'src/pages/index.astro'],
    ['2026-12-26', 'docs/plan.md'],
  ]);
  const copy = join(folder, 'shallow');
  execFileSync(
    'git',
    ['clone', '--depth', '1', pathToFileURL(repository).href, copy],
    { stdio: 'pipe' },
  );
  assert.throws(() => readLastUpdate(copy), /history is incomplete/);
});

test('P7 C3: a folder without history stops the build and says why', () => {
  const bare = join(folder, 'no-history');
  mkdirSync(bare);
  assert.throws(() => readLastUpdate(bare), /history cannot be read/);
});

test('P7 C3: a history that never changed the site stops the build and says why', () => {
  const repository = createRepository('only-docs', [
    ['2026-12-26', 'docs/plan.md'],
  ]);
  assert.throws(() => readLastUpdate(repository), /no commit changes/);
});
