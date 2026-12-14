import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync, symlinkSync, cpSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SKILLS, SKILL_ALIASES, CLAUDE_PLUGIN_KEY, CLAUDE_PLUGIN_NAME,
  PACKAGE_VERSION, getAgentsSkillsDir, getClaudeSkillsDir, getClaudePluginSkillsPath,
} from '../lib/config.js';
import { canonicalSkills, expandSkills, installedSelection, validateAliases } from '../lib/skill-aliases.js';
import { installSkill, installSkills } from '../lib/installer.js';
import { createSkillSymlinks } from '../lib/symlink.js';
import { removeSkills, removeSkillSymlinks, removeUnselectedSkills, removeUnselectedSymlinks } from '../lib/cleanup.js';

const run = promisify(execFile);
const root = fileURLToPath(new URL('../', import.meta.url));
const [alias, target] = Object.entries(SKILL_ALIASES)[0];

function fixture(t) {
  const base = mkdtempSync(join(tmpdir(), 'release-alias-'));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  return { base, dir: getAgentsSkillsDir(base), mirror: getClaudeSkillsDir(base) };
}

test('invalid alias destinations, cycles, collisions and retired names are rejected', () => {
  for (const map of [{ old: 'missing' }, { a: 'b', b: 'a' }, { current: 'current' }, { retired: 'current' }]) {
    assert.throws(() => validateAliases(map, ['current'], ['retired']));
  }
  assert.deepEqual(canonicalSkills([alias, target]), [target]);
  assert.deepEqual(expandSkills([alias, target]), [target, alias]);
  assert.ok(!SKILLS.includes(alias));
});

test('both entry points require explicit invocation and the alias delegates to the installed sibling', () => {
  for (const name of [target, alias]) {
    const path = join(root, 'skills', name);
    const body = readFileSync(join(path, 'SKILL.md'), 'utf8');
    assert.match(body, /This is an explicit-only skill/);
    assert.match(body, /explicit approval/i);
    assert.match(readFileSync(join(path, 'agents/openai.yaml'), 'utf8'), /allow_implicit_invocation: false/);
    if (name === alias) assert.ok(body.includes(`../${target}/SKILL.md`));
  }
});

test('selecting either spelling installs one feature and removes both on deselection', async t => {
  const { base, dir, mirror } = fixture(t);
  const result = await installSkills(root, base, [alias, target]);
  assert.deepEqual(result.installed, [target]);
  assert.deepEqual(installedSelection(base), [target]);
  assert.deepEqual((await createSkillSymlinks(mirror, [alias], base)).linked, [target, alias]);
  removeUnselectedSkills(base, [alias]);
  for (const name of [target, alias]) assert.ok(existsSync(join(mirror, name, 'SKILL.md')));
  removeUnselectedSkills(base, [SKILLS[0]]);
  assert.equal(removeUnselectedSymlinks(mirror, [SKILLS[0]]).removed.length, 2);
  assert.deepEqual(installedSelection(base), []);
  assert.ok(!existsSync(join(dir, target)));
});

test('package copies, custom content and foreign links survive only when appropriate', async t => {
  const { base, dir, mirror } = fixture(t);
  const pkg = join(base, 'package');
  for (const name of [alias, target]) {
    cpSync(join(root, 'skills', name), join(pkg, 'skills', name), { recursive: true });
  }
  await installSkills(pkg, base, [target]);
  assert.deepEqual(removeSkills(base).removed.sort(), [alias, target].sort());
  await installSkills(pkg, base, [alias]);
  writeFileSync(join(dir, alias, 'custom.txt'), 'keep');
  await assert.rejects(installSkills(pkg, base, [target]), /Preserved/);
  mkdirSync(mirror, { recursive: true });
  symlinkSync(pkg, join(mirror, target), 'dir');
  assert.ok((await createSkillSymlinks(mirror, [target], base)).failed.includes(target));
  assert.ok(removeSkillSymlinks(mirror).failed.includes(target));
  assert.ok(removeSkills(base).failed.includes(alias));
  assert.ok(existsSync(join(dir, alias, 'custom.txt')));
  assert.ok(existsSync(join(mirror, target)));
});

test('an edited canonical copy prevents migration without replacing either entry', async t => {
  const { base, dir } = fixture(t);
  const pkg = join(base, 'package');
  for (const name of [target, alias]) {
    cpSync(join(root, 'skills', name), join(pkg, 'skills', name), { recursive: true });
  }
  await installSkills(pkg, base, [alias]);
  const edited = join(dir, target, 'SKILL.md');
  writeFileSync(edited, 'custom workflow');
  const original = readFileSync(join(dir, alias, 'SKILL.md'), 'utf8');
  writeFileSync(join(pkg, 'skills', alias, 'SKILL.md'), 'new alias');
  await assert.rejects(installSkills(pkg, base, [alias]), /Preserved/);
  assert.equal(readFileSync(edited, 'utf8'), 'custom workflow');
  assert.equal(readFileSync(join(dir, alias, 'SKILL.md'), 'utf8'), original);
});

test('old and refreshed enabled plugin caches suppress only their own names', async t => {
  const { base, mirror } = fixture(t);
  await installSkills(root, base, [alias]);
  const cache = join(getClaudePluginSkillsPath(base), '1.0.0', 'skills');
  mkdirSync(join(cache, alias), { recursive: true });
  writeFileSync(join(base, '.claude/settings.json'), JSON.stringify({ enabledPlugins: { [CLAUDE_PLUGIN_KEY]: true } }));
  const links = await createSkillSymlinks(mirror, [target], base);
  assert.deepEqual(links.linked, [target]);
  assert.deepEqual(links.skipped, [alias]);
  mkdirSync(join(cache, target));
  assert.deepEqual((await createSkillSymlinks(mirror, [target], base)).skipped, [target, alias]);
  assert.ok(!existsSync(join(mirror, target)));
});

test('CLI migrates an alias-only local install and preserves home and foreign entries', async t => {
  const { base, dir, mirror } = fixture(t);
  const home = join(base, 'home');
  const bin = join(root, 'bin', CLAUDE_PLUGIN_NAME + '.js');
  mkdirSync(join(getAgentsSkillsDir(home), alias), { recursive: true });
  mkdirSync(join(dir, 'foreign'), { recursive: true });
  mkdirSync(mirror, { recursive: true });
  symlinkSync(join(root, 'skills', alias), join(dir, alias), 'dir');
  symlinkSync(join(dir, alias), join(mirror, alias), 'dir');
  await run(process.execPath, [bin, 'update', '--local'], {
    cwd: base, env: { ...process.env, HOME: home, USERPROFILE: home,
      [CLAUDE_PLUGIN_NAME.toUpperCase() + '_TEST_NPM_LATEST_VERSION']: PACKAGE_VERSION },
  });
  for (const name of [target, alias]) assert.ok(existsSync(join(mirror, name, 'SKILL.md')));
  assert.deepEqual(installedSelection(base), [target]);
  assert.ok(existsSync(join(dir, 'foreign')));
  assert.ok(!existsSync(join(getAgentsSkillsDir(home), target)));
});

test('direct install and automatic sync restore a missing target without enrolling other skills', async t => {
  const { base, dir, mirror } = fixture(t);
  assert.ok(await installSkill(root, alias, base));
  assert.ok(existsSync(join(dir, target, 'SKILL.md')));
  await createSkillSymlinks(mirror, [alias], base);
  rmSync(join(dir, target));
  await run(process.execPath, [join(root, 'lib/sync-installed.js')], {
    cwd: base, env: { ...process.env, HOME: base, USERPROFILE: base },
  });
  assert.deepEqual(installedSelection(base), [target]);
  for (const name of [alias, target]) assert.ok(existsSync(join(mirror, name, 'SKILL.md')));
});

test('a missing canonical source leaves the old installation untouched', async t => {
  const { base, dir } = fixture(t);
  await installSkills(root, base, [target]);
  await assert.rejects(installSkills(join(base, 'absent'), base, [alias]), /Missing skill source/);
  for (const name of [alias, target]) assert.ok(existsSync(join(dir, name, 'SKILL.md')));
});

test('uninstall removes the pair only in the selected scope', async t => {
  const { base, dir } = fixture(t);
  const other = fixture(t);
  await installSkills(root, base, [alias]);
  await installSkills(root, other.base, [target]);
  removeSkills(base);
  assert.deepEqual(installedSelection(other.base), [target]);
  assert.ok(!existsSync(join(dir, alias)));
  assert.ok(!existsSync(join(dir, target)));
});

test('release workflow references resolve relative to their own directory', () => {
  const refs = join(root, 'skills', target, 'references');
  for (const name of readdirSync(refs).filter(file => file.endsWith('.md'))) {
    const text = readFileSync(join(refs, name), 'utf8');
    for (const [, path] of text.matchAll(/\]\(([^)]+\.md)(?:#[^)]*)?\)/g)) {
      if (!path.includes('://')) assert.ok(existsSync(join(refs, path)), `${name}: ${path}`);
    }
  }
});
