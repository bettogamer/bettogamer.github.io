import { execFileSync } from 'node:child_process';

/**
 * The day (`2026-12-25`) of the last commit that changed what the site publishes.
 * It throws, which stops the build, when the history cannot tell that day.
 */
export function readLastUpdate(repository: string): string {
  const git = (...args: string[]) => {
    try {
      return execFileSync('git', args, {
        cwd: repository,
        encoding: 'utf8',
        stdio: 'pipe',
      }).trim();
    } catch (cause) {
      throw new Error(
        'The date of the last update comes from git, and its history cannot be read here.',
        { cause },
      );
    }
  };

  // In a shallow copy git answers with the day of its oldest commit, and no warning.
  if (git('rev-parse', '--is-shallow-repository') === 'true') {
    throw new Error(
      'The date of the last update comes from git, and the history is incomplete in this shallow copy. Run `git fetch --unshallow`, or clone without `--depth`.',
    );
  }
  const day = git('log', '-1', '--format=%cs', '--', 'src', 'public');
  if (day === '') {
    throw new Error(
      'The date of the last update comes from git, and no commit changes `src/` or `public/`.',
    );
  }
  return day;
}
