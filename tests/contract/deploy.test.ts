import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'yaml';

type Step = {
  uses?: string;
  run?: string;
  if?: string;
  with?: Record<string, string | number>;
  'continue-on-error'?: boolean;
};
type Job = {
  needs?: string | string[];
  if?: string;
  steps: Step[];
  'continue-on-error'?: boolean;
};
type Workflow = {
  on: { push?: { branches?: string[]; tags?: string[] }; pull_request?: null };
  jobs: Record<string, Job>;
};
type GitHubEvent = { event_name: string; ref: string };

const read = (path: string) =>
  readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');

const workflow: Workflow = parse(read('.github/workflows/deploy.yml'));
const scripts: Record<string, string> = JSON.parse(
  read('package.json'),
).scripts;

const pushToMain = { event_name: 'push', ref: 'refs/heads/main' };
const pushToOtherBranch = { event_name: 'push', ref: 'refs/heads/feat/x' };
const pullRequest = { event_name: 'pull_request', ref: 'refs/pull/1/merge' };

function findJob(does: (step: Step) => boolean, what: string): [string, Job] {
  const found = Object.entries(workflow.jobs).filter(([, job]) =>
    job.steps.some(does),
  );
  assert.equal(found.length, 1, `exactly one job ${what}`);
  return found[0];
}

const findPublishJob = () =>
  findJob(
    ({ uses }) => uses?.startsWith('actions/deploy-pages@') ?? false,
    'publishes the site',
  );

const runsChecks = (step: Step) =>
  (step.run ?? step.with?.['build-cmd']) === 'npm run check';

const findChecksJob = () => findJob(runsChecks, 'runs the checks');

// The conditions used here (==, &&, || and quoted text) mean the same in JavaScript.
// A status function such as always(), which would skip the checks, throws.
function allows(condition: string | undefined, github: GitHubEvent): boolean {
  return Boolean(
    new Function('github', `return (${condition ?? 'true'})`)(github),
  );
}

test('C6: a push to main publishes with no manual step', () => {
  const [, publish] = findPublishJob();
  assert.deepEqual(workflow.on.push, { branches: ['main'] });
  assert.equal(allows(publish.if, pushToMain), true);
});

test('C6: a push to another branch or a pull request does not publish', () => {
  const [, publish] = findPublishJob();
  assert.deepEqual(Object.keys(workflow.on).sort(), ['pull_request', 'push']);
  assert.equal(allows(publish.if, pushToOtherBranch), false);
  assert.equal(allows(publish.if, pullRequest), false);
});

test('C6: publishing waits for the checks, and a failed check stops it', () => {
  const [, publish] = findPublishJob();
  const [checksName, checks] = findChecksJob();
  assert.ok([publish.needs].flat().includes(checksName));
  assert.equal(checks.if, undefined);
  assert.ok(!checks['continue-on-error']);
  const step = checks.steps.find(runsChecks);
  assert.equal(step?.if, undefined);
  assert.ok(!step?.['continue-on-error']);
});

test('P7 C4: the checks build the site on the full history of the repository', () => {
  const [, checks] = findChecksJob();
  const checkouts = checks.steps.filter(({ uses }) =>
    uses?.startsWith('actions/checkout@'),
  );
  assert.equal(checkouts.length, 1, 'the job downloads the repository once');
  const [checkout] = checkouts;
  assert.ok(
    checks.steps.indexOf(checkout) < checks.steps.findIndex(runsChecks),
    'the repository is there before the checks run',
  );
  assert.equal(checkout.if, undefined);
  // 0 is every commit; without it the action downloads only the last one.
  assert.equal(checkout.with?.['fetch-depth'], 0);
});

test('C6: the checks are types, format and build, stopping at the first failure', () => {
  const commands = scripts.check.split(' && ');
  for (const name of ['types', 'format:check', 'build']) {
    assert.ok(commands.includes(`npm run ${name}`), `check runs ${name}`);
  }
  assert.equal(scripts.types, 'astro check');
  assert.equal(scripts['format:check'], 'prettier --check .');
  assert.equal(scripts.build, 'astro build');
});
