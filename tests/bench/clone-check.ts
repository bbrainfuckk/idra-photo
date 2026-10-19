/**
 * The "clone and install" experience, checked end to end: git clone the committed repo into a temp
 * folder, then use ONLY the files in that clone (no npm install) to install into a throwaway
 * CODEX_HOME, run doctor, run a simulated batch, and uninstall.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { REPO_ROOT } from '../helpers.js';
import { FakeHost } from '../../src/sim/fakeHost.js';

const tmp = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), 'idra-clone-')));
const clone = path.join(tmp, 'idra photo clone');
execFileSync('git', ['clone', '--quiet', REPO_ROOT, clone]);
const win = process.platform === 'win32';
const launcher = path.join(clone, win ? 'idra-photo.cmd' : 'idra-photo.sh');
const codexHome = path.join(tmp, 'codex-home');
const ws = path.join(tmp, 'Idra Photo');
fs.mkdirSync(codexHome);

function launch(args: string[], env: Record<string, string> = {}) {
  const e = { ...process.env, CODEX_HOME: codexHome, ...env };
  const r = win
    ? spawnSync('cmd.exe', ['/d', '/s', '/c', `"${[launcher, ...args].map((a) => `"${a}"`).join(' ')}"`], { encoding: 'utf8', env: e, windowsVerbatimArguments: true })
    : spawnSync('/bin/sh', [launcher, ...args], { encoding: 'utf8', env: e });
  return { code: r.status, out: `${r.stdout}${r.stderr}`.trim() };
}

const report: Record<string, unknown> = {
  clone_has_node_modules: fs.existsSync(path.join(clone, 'node_modules')),
  clone_has_bundle: fs.existsSync(path.join(clone, 'idra-photo.mjs')),
  agent_entry_present: fs.existsSync(path.join(clone, 'AGENTS.md')) && fs.existsSync(path.join(clone, 'CLAUDE.md')),
};
const install = launch(['install-codex', '--workspace', ws]);
report['install'] = { code: install.code, out: install.out.split('\n').slice(-6) };
const cfg = fs.existsSync(path.join(codexHome, 'config.toml')) ? fs.readFileSync(path.join(codexHome, 'config.toml'), 'utf8') : '';
report['config_mentions_launcher'] = cfg.includes(path.basename(launcher));
report['codex_skill_present'] = fs.existsSync(path.join(codexHome, 'skills', 'idra-photo', 'SKILL.md'));
report['codex_critique_present'] = fs.existsSync(path.join(codexHome, 'skills', 'idra-photo', 'references', 'idra-anti.md'));
const claudeProject = path.join(tmp, 'claude-project');
const claude = launch(['install-claude', '--project', claudeProject, '--workspace', path.join(tmp, 'claude-images')]);
report['claude_install'] = { code: claude.code };
report['claude_skill_present'] = fs.existsSync(path.join(claudeProject, '.claude', 'skills', 'idra-photo', 'SKILL.md'));
report['claude_critique_present'] = fs.existsSync(path.join(claudeProject, '.claude', 'skills', 'idra-photo', 'references', 'idra-anti.md'));
const doctor = launch(['doctor'], { IDRA_WORKSPACE: ws });
report['doctor'] = { code: doctor.code, lines: doctor.out.split('\n').map((l) => l.slice(0, 110)) };
const sim = launch(['simulate', '--workspace', path.join(tmp, 'sim'), '--count', '3']);
report['simulate'] = { code: sim.code, tail: sim.out.split('\n').slice(-4) };
const un = launch(['uninstall-codex']);
report['uninstall'] = { code: un.code, out: un.out };
const host = await FakeHost.connect({ cliPath: path.join(clone, 'idra-photo.mjs'), workspace: path.join(tmp, 'library') });
const library = await host.call('idra_design_library', {});
await host.close();
const librarySources = (library.data['sources'] as unknown[] | undefined)?.length ?? 0;
report['design_library_sources'] = librarySources;
console.log(JSON.stringify(report, null, 2));
const ok = !report['clone_has_node_modules'] && report['clone_has_bundle'] && report['agent_entry_present'] && install.code === 0 && report['config_mentions_launcher'] && report['codex_skill_present'] && report['codex_critique_present'] && claude.code === 0 && report['claude_skill_present'] && report['claude_critique_present'] && doctor.code === 0 && sim.code === 0 && un.code === 0 && librarySources === 6;
try {
  fs.rmSync(tmp, { recursive: true, force: true });
} catch {
  /* best effort */
}
process.exit(ok ? 0 : 1);
