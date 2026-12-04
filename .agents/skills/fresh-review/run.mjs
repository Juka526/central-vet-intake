import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mergeArguments, reviewHead, verdictComment, verifyBase } from './gate.mjs';

const repo = 'Juka526/central-vet-intake';
const [prNumber, issueNumber, mode] = process.argv.slice(2);
if (!/^\d+$/.test(prNumber ?? '') || !/^\d+$/.test(issueNumber ?? '') ||
    (mode && mode !== '--review-only')) throw new Error('Usage: run.sh <pr> <issue> [--review-only]');
if (process.env.HERDR_ENV !== '1' || !process.env.HERDR_WORKSPACE_ID) throw new Error('Run inside Herdr.');

const run = (command, args, options = {}) => execFileSync(command, args, {
  encoding: 'utf8', timeout: 60000, maxBuffer: 2000000, ...options,
}).trim();
const git = (...args) => run('git', args);
const gh = (...args) => run('gh', [...args, '--repo', repo]);
const origin = git('remote', 'get-url', 'origin').replace(/\.git$/, '');
if (!['https://github.com/' + repo, 'git@github.com:' + repo, 'ssh://git@github.com/' + repo].includes(origin) ||
    git('branch', '--show-current') !== 'main' || git('status', '--porcelain') ||
    git('rev-parse', 'HEAD') !== git('rev-parse', 'origin/main')) {
  throw new Error('Run from the clean destination repository main checkout.');
}
const herdr = (...args) => JSON.parse(run('herdr', args)).result;
const readPr = (includeComments = false) => JSON.parse(gh('pr', 'view', prNumber, '--json',
  'number,title,body,state,isDraft,baseRefName,baseRefOid,headRefOid,milestone,closingIssuesReferences' +
  (includeComments ? ',comments' : '')));
const issue = JSON.parse(gh('issue', 'view', issueNumber, '--json', 'number,title,body,milestone,url'));
const pr = readPr();
const sha = reviewHead(pr, issue);
const base = git('rev-parse', 'origin/main');
verifyBase(pr, base);
const trusted = path => git('show', base + ':' + path);
const standards = [
  trusted('AGENTS.md'),
  trusted('.agents/skills/standards-spec-review/SKILL.md'),
].join('\n\n');
const previousVerdicts = JSON.parse(gh('pr', 'view', prNumber, '--json', 'comments')).comments
  .filter(item => /^<!-- fresh-review:[a-f0-9]{40} -->\nVERDICT: (?:APPROVE|REQUEST_CHANGES)$/m.test(item.body.split('\n').slice(0,2).join('\n')))
  .slice(-1).map(item => item.body.slice(0, 12000)).join('');
const reviewer = fileURLToPath(new URL('./review.mjs', import.meta.url));
git('fetch', '--quiet', 'origin', 'refs/pull/' + prNumber + '/head');
if (git('rev-parse', 'FETCH_HEAD') !== sha) throw new Error('The PR moved before review.');
try {
  git('merge-base', '--is-ancestor', base, sha);
} catch {
  throw new Error('The reviewed HEAD must contain current main. Update the PR and request a fresh review.');
}

const directory = mkdtempSync(join(tmpdir(), 'central-vet-review-'));
const checkout = join(directory, 'candidate');
let tab;
let checkedOut = false;
let lock;
const quote = value => "'" + value.replaceAll("'", "'\\''") + "'";
try {
  const lockPath = join(git('rev-parse', '--path-format=absolute', '--git-common-dir'), 'fresh-review-pr-' + pr.number + '.lock');
  try {
    mkdirSync(lockPath, { mode: 0o700 });
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error('A review is already active for PR #' + pr.number + '.');
    throw error;
  }
  lock = lockPath;

  git('-c', 'core.hooksPath=/dev/null', 'worktree', 'add', '--quiet', '--detach', '--no-checkout', checkout, sha);
  checkedOut = true;
  // Materialize the committed blobs without host checkout hooks, filters or export attributes.
  const entries = git('ls-tree', '-r', '-z', sha).split('\0').filter(Boolean);
  for (const entry of entries) {
    const separator = entry.indexOf('\t');
    const [mode, type, object] = entry.slice(0, separator).split(' ');
    const file = entry.slice(separator + 1);
    if (type !== 'blob' || !['100644', '100755'].includes(mode) ||
        file.split('/').some(part => !part || ['.', '..', '.git'].includes(part.toLowerCase()))) {
      throw new Error('Cannot materialize this path safely for isolated tests: ' + file);
    }
    const destination = join(checkout, file);
    mkdirSync(dirname(destination), { recursive: true });
    const blob = execFileSync('git', ['cat-file', 'blob', object], { timeout: 10000, maxBuffer: 64 * 1024 * 1024 });
    writeFileSync(destination, blob, { flag: 'wx', mode: mode === '100755' ? 0o755 : 0o644 });
  }
  const diff = git('diff', '--no-ext-diff', base + '...'+sha);
  if (!diff) throw new Error('The reviewed diff is empty.');
  writeFileSync(join(directory, 'brief.txt'), [
    'PR #' + prNumber + ' head ' + sha + ' base ' + base,
    'Trusted standards:\n' + standards,
    'PR description:\n' + pr.title + '\n' + pr.body,
    'Originating issue:\n' + issue.title + '\n' + issue.body,
    'Previous verdicts:\n' + previousVerdicts,
    'Pinned diff:\n' + diff,
  ].join('\n\n'));
  const session = herdr('tab', 'create', '--workspace', process.env.HERDR_WORKSPACE_ID, '--cwd', directory,
    '--label', 'review-' + prNumber + '-' + sha.slice(0, 7), '--no-focus');
  tab = session.tab.tab_id;
  const done = join(directory, 'done');
  const command = 'cd ' + quote(directory) + ' && ' + quote(process.execPath) + ' ' +
    quote(reviewer) + ' ' + quote(directory) + '; code=$?; printf "%s" "$code" > ' + quote(done);
  run('herdr', ['pane', 'run', session.root_pane.pane_id, command]);
  const end = Date.now() + 9 * 60 * 1000;
  while (!existsSync(done) && Date.now() < end) await new Promise(resolve => setTimeout(resolve, 2000));
  if (!existsSync(done) || readFileSync(done, 'utf8') !== '0') throw new Error('Fresh Codex review did not complete.');
  const verdict = JSON.parse(readFileSync(join(directory, 'verdict.json'), 'utf8'));
  const { testsPassed } = JSON.parse(readFileSync(join(directory, 'test-result.json'), 'utf8'));
  const comment = verdictComment(sha, verdict, testsPassed === true);
  const reviewed = readPr();
  verifyBase(reviewed, base);
  if (reviewHead(reviewed, issue) !== sha) throw new Error('The PR moved during review. Start a fresh reviewer.');
  const bodyFile = join(directory, 'comment.md');
  writeFileSync(bodyFile, comment);
  const url = gh('pr', 'comment', prNumber, '--body-file', bodyFile);
  console.log('SHA=' + sha + '\n' + url + '\n' + comment.split('\n')[1]);
  if (!mode && testsPassed === true && verdict.verdict === 'APPROVE') {
    const actor = run('gh', ['api', 'user', '--jq', '.login']);
    const current = readPr(true);
    verifyBase(current, base);
    const latest = current.comments.findLast(item => {
      const [marker, decision] = item.body.split('\n');
      return marker === '<!-- fresh-review:' + sha + ' -->' &&
        ['VERDICT: APPROVE', 'VERDICT: REQUEST_CHANGES'].includes(decision);
    });
    if (!actor || latest?.url !== url || latest.author?.login !== actor ||
        latest.body.trimEnd() !== comment.trimEnd()) {
      throw new Error('The latest exact-head verdict is no longer this run’s recorded APPROVE.');
    }
    console.log(gh(...mergeArguments(current, issue, verdict)));
  }
} finally {
  try {
    if (tab) run('herdr', ['tab', 'close', tab]);
  } finally {
    try {
      if (checkedOut) git('worktree', 'remove', '--force', checkout);
      rmSync(directory, { recursive: true, force: true });
    } finally {
      if (lock) rmdirSync(lock);
    }
  }
}
