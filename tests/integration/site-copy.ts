import {
  copyFileSync,
  cpSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  symlinkSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repository = fileURLToPath(new URL('../../', import.meta.url));

/**
 * Runs `use` on a copy of the site outside the repository, removed at the end.
 * Only `src/` is its own: the other folders are links to the ones here, and nothing is written in them.
 */
export function withSiteCopy<Result>(use: (copy: string) => Result): Result {
  const copy = mkdtempSync(join(tmpdir(), 'site-copy-'));
  try {
    for (const entry of readdirSync(repository, { withFileTypes: true })) {
      const from = join(repository, entry.name);
      const to = join(copy, entry.name);
      if (['dist', 'dist-sample', '.astro'].includes(entry.name)) continue;
      if (entry.name === 'src') cpSync(from, to, { recursive: true });
      else if (entry.isFile()) copyFileSync(from, to);
      // A folder, or the link to one that stands for it in a copy of a copy.
      else symlinkSync(from, to, 'junction');
    }
    return use(copy);
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
}
