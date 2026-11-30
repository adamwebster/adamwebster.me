// Runs deploy.sh. On Windows it runs inside WSL, which has ssh and rsync.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const settings = new URL('../.env.deploy', import.meta.url);

/** The WSL system to use, if the default one will not do. */
function distribution() {
  if (process.env.DEPLOY_WSL) return process.env.DEPLOY_WSL;
  if (!existsSync(settings)) return '';
  const line = readFileSync(settings, 'utf8').match(/^DEPLOY_WSL=(.*)$/m);
  return line ? line[1].trim().replace(/^(["'])(.*)\1$/, '$2') : '';
}

const script = ['scripts/deploy.sh', ...process.argv.slice(2)];
let command = 'bash';
let args = script;
if (process.platform === 'win32') {
  const name = distribution();
  command = 'wsl.exe';
  args = [...(name ? ['-d', name] : []), '-e', 'bash', ...script];
}

const result = spawnSync(command, args, { cwd: root, stdio: 'inherit' });
if (result.error) console.error(`Deploy stopped: ${result.error.message}`);
process.exit(result.status ?? 1);
