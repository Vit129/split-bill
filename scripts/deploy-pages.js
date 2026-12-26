// Publish the static app to GitHub Pages from this machine: build, commit dist/ to the gh-pages branch, push,
// then wait until the live site serves this commit. The checkout and its index are not touched.
// Usage: npm run deploy   (clean tree, HEAD already on origin/main)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://vit129.github.io/split-bill';
const git = (args, env = {}) =>
  execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', env: { ...process.env, ...env } }).trim();

async function liveCommit() {
  const response = await fetch(`${SITE}/deploy-info.json?nocache=${Date.now()}`);
  return response.ok ? (await response.json()).commit : `HTTP ${response.status}`;
}

async function main() {
  if (git(['status', '--porcelain'])) throw new Error('Deploy needs a clean working tree.');
  git(['fetch', 'origin']);
  const commit = git(['rev-parse', 'HEAD']);
  if (commit !== git(['rev-parse', 'origin/main'])) throw new Error('Deploy needs HEAD to match origin/main.');

  execFileSync('npm', ['run', 'build'], { cwd: ROOT, stdio: 'inherit', shell: process.platform === 'win32' });
  fs.writeFileSync(path.join(DIST, '.nojekyll'), '');
  fs.writeFileSync(path.join(DIST, 'deploy-info.json'), `${JSON.stringify({ commit })}\n`);

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pages-'));
  try {
    const index = { GIT_INDEX_FILE: path.join(tmp, 'index') };
    git(['--work-tree', DIST, 'add', '--all', '--force', '.'], index);
    const tree = git(['write-tree'], index);
    const parent = git(['ls-remote', 'origin', 'refs/heads/gh-pages']).split('\t')[0];
    if (parent) git(['fetch', 'origin', 'refs/heads/gh-pages']);
    const site = git(['commit-tree', tree, ...(parent ? ['-p', parent] : []), '-m', `deploy: ${commit}`]);
    git(['push', 'origin', `${site}:refs/heads/gh-pages`]);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }

  for (let attempt = 0; attempt < 30; attempt += 1) {
    if ((await liveCommit()) === commit) {
      console.log(`Live at ${SITE}/ (${commit.slice(0, 7)})`);
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 10_000));
  }
  throw new Error(`gh-pages is pushed, but ${SITE} serves ${await liveCommit()} instead of ${commit}.`);
}

main().catch((err) => {
  console.error(`\n❌ ${err.message}`);
  process.exit(1);
});
