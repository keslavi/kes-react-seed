import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const publishDir = dirname(fileURLToPath(import.meta.url));
const root = resolve(publishDir, '..');
const archive = resolve(publishDir, 'seed-source.zip');

const revision = spawnSync('git', ['rev-parse', '--verify', 'HEAD'], {
  cwd: root,
  encoding: 'utf8',
});

if (revision.error || revision.status !== 0) {
  console.error('Could not resolve the current Git commit:', revision.error?.message || revision.stderr);
  process.exit(1);
}

const commit = revision.stdout.trim();
const result = spawnSync('git', ['archive', '--format=zip', `--output=${archive}`, commit], {
  cwd: root,
  stdio: 'inherit',
});

if (result.error || result.status !== 0) {
  console.error('Could not create the source archive:', result.error?.message || `git exited with status ${result.status}`);
  process.exit(1);
}

console.log(`Created ${archive} from commit ${commit}.`);
console.log('Uncommitted and untracked files are not included.');
