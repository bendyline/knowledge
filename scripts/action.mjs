// The workflow files only select an operation and supply inputs. All workflow
// logic lives in Node and is also available through src/cli.mjs locally.
import { execFileSync, spawnSync } from 'node:child_process';
import { appendFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { catalogs } from '../src/catalogs.mjs';
import { releaseDir } from '../src/build.mjs';
const operation = process.argv[2];
const catalog = process.env.CATALOG;
const version = process.env.CATALOG_VERSION;
const packageArgs = process.env.PACKAGE_KEY ? ['--package', process.env.PACKAGE_KEY] : [];
const cli = fileURLToPath(new URL('../src/cli.mjs', import.meta.url));
const run = (...args) => execFileSync(process.execPath, [cli, ...args], { stdio: 'inherit' });
if (operation === 'sync') {
  const sync = spawnSync(process.execPath, [cli, 'sync', '--apply', '--report', '.work/sync-report.json'], { stdio: 'inherit' });
  if (sync.error) throw sync.error;
  if (sync.status !== 0 && sync.status !== 2) throw new Error(`Catalog sync did not complete: ${sync.signal ?? sync.status}`);
  // Rate limits do not fail the run, so show them on its summary page.
  const limited = JSON.parse(await readFile('.work/sync-report.json', 'utf8')).filter(r => r.status === 'retained: rate limited');
  if (limited.length) console.log(`::warning title=Catalogs not refreshed::Rate limited; current content kept until a later sync: ${limited.map(r => r.catalog).join(', ')}`);
  run('validate');
  run('sync-pr');
  if (sync.status === 2) {
    console.error('One or more catalog refreshes failed. See the sync-report artifact.');
    process.exitCode = 1;
  }
} else if (operation === 'build') {
  run('prepare', '--catalog', catalog);
  run('build', '--catalog', catalog, '--version', version, ...packageArgs);
  const [selected] = await catalogs(process.cwd(), catalog);
  const { exists } = await import('../src/files.mjs');
  const { resolve } = await import('node:path');
  run('verify', '--catalog', catalog, '--version', version, ...packageArgs,
    ...(await exists(resolve(selected.dir, 'tests/semantic-queries.json')) ? ['--semantic'] : []));
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `release-dir=${releaseDir(selected, version, process.env.PACKAGE_KEY || undefined)}\n`);
} else if (operation === 'publish') run('publish', '--catalog', catalog, '--version', version, ...packageArgs, '--apply');
else if (operation === 'gilde') run('gilde', '--catalog', catalog, '--version', version, ...packageArgs, '--apply');
else throw new Error(`Unknown workflow operation ${operation}`);
