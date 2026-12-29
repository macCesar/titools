import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync, symlinkSync, cpSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SKILLS, SKILL_ALIASES, SKILL_RENAMES, LEGACY_SKILLS, CLAUDE_PLUGIN_KEY, CLAUDE_PLUGIN_NAME,
  PACKAGE_VERSION, getAgentsSkillsDir, getClaudeSkillsDir, getClaudePluginSkillsPath,
} from '../lib/config.js';
import { canonicalSkills, expandSkills, installedSelection, validateAliases } from '../lib/skill-aliases.js';
import { installSkill, installSkills } from '../lib/installer.js';
import { createSkillSymlinks } from '../lib/symlink.js';
import { removeSkills, removeSkillSymlinks, removeUnselectedSkills, removeUnselectedSymlinks } from '../lib/cleanup.js';

const run = promisify(execFile);
const root = fileURLToPath(new URL('../', import.meta.url));
const target = CLAUDE_PLUGIN_NAME === 'titools' ? 'ti-module-release' : 'repo-release';
const retired = Object.keys(SKILL_RENAMES).filter(name => SKILL_RENAMES[name] === target);

function fixture(t) {
  const base = mkdtempSync(join(tmpdir(), 'release-alias-'));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  return { base, dir: getAgentsSkillsDir(base), mirror: getClaudeSkillsDir(base) };
}

test('invalid alias destinations, cycles, collisions and retired names are rejected', () => {
  for (const map of [{ old: 'missing' }, { a: 'b', b: 'a' }, { current: 'current' }, { retired: 'current' }]) {
    assert.throws(() => validateAliases(map, ['current'], ['retired']));
  }
  assert.ok(SKILLS.includes(target));
  assert.ok(retired.length);
  for (const name of retired) {
    assert.ok(LEGACY_SKILLS.includes(name));
    assert.ok(!SKILLS.includes(name));
    assert.ok(!Object.hasOwn(SKILL_ALIASES, name));
    assert.deepEqual(canonicalSkills([name]), [name]);
    assert.ok(!existsSync(join(root, 'skills', name)));
  }
  assert.deepEqual(expandSkills([target]), [target]);
});

test('the canonical release skill remains explicit-only in the CLI and the plugin', async t => {
  const { base } = fixture(t);
  const path = join(root, 'skills', target);
  const body = readFileSync(join(path, 'SKILL.md'), 'utf8');
  assert.ok(body.includes(`name: ${target}\n`));
  assert.match(body, /This is an explicit-only skill/);
  assert.match(body, /explicit approval/i);
  const metadata = readFileSync(join(path, 'agents/openai.yaml'), 'utf8');
  assert.match(metadata, /allow_implicit_invocation: false/);
  const { stdout } = await run(process.execPath, [join(root, 'bin', CLAUDE_PLUGIN_NAME + '.js'), '--help'], {
    cwd: base, env: { ...process.env, HOME: base, USERPROFILE: base },
  });
  for (const text of [body, metadata, stdout]) {
    assert.ok(text.includes('$' + target));
    for (const name of retired) assert.ok(!text.includes('$' + name));
  }
});

test('install and deselection manage only the new name', async t => {
  const { base, dir, mirror } = fixture(t);
  for (const name of retired) assert.equal(await installSkill(root, name, base), false);
  assert.deepEqual((await installSkills(root, base, [target])).installed, [target]);
  assert.deepEqual(installedSelection(base), [target]);
  assert.deepEqual((await createSkillSymlinks(mirror, [target], base)).linked, [target]);
  for (const path of [dir, mirror]) assert.deepEqual(readdirSync(path), [target]);
  assert.deepEqual(removeUnselectedSkills(base, [SKILLS[0]]).removed, [target]);
  assert.deepEqual(removeUnselectedSymlinks(mirror, [SKILLS[0]]).removed, [target]);
  assert.deepEqual(installedSelection(base), []);
});

test('managed package copies can be removed while custom copies and foreign links survive', async t => {
  const { base, dir, mirror } = fixture(t);
  const pkg = join(base, 'package');
  cpSync(join(root, 'skills', target), join(pkg, 'skills', target), { recursive: true });
  await installSkills(pkg, base, [target]);
  assert.deepEqual(removeSkills(base).removed, [target]);
  await installSkills(pkg, base, [target]);
  writeFileSync(join(dir, target, 'custom.txt'), 'keep');
  await assert.rejects(installSkills(pkg, base, [target]), /Preserved/);
  mkdirSync(mirror, { recursive: true });
  symlinkSync(pkg, join(mirror, target), 'dir');
  assert.ok((await createSkillSymlinks(mirror, [target], base)).failed.includes(target));
  assert.ok(removeSkillSymlinks(mirror).failed.includes(target));
  assert.ok(removeSkills(base).failed.includes(target));
  assert.ok(existsSync(join(dir, target, 'custom.txt')));
  assert.ok(existsSync(join(mirror, target)));
});

test('a custom retired skill is never adopted or deleted', async t => {
  const { base, dir } = fixture(t);
  for (const name of retired) {
    mkdirSync(join(dir, name), { recursive: true });
    writeFileSync(join(dir, name, 'SKILL.md'), 'custom workflow');
  }
  assert.deepEqual(installedSelection(base), []);
  await assert.rejects(run(process.execPath, [join(root, 'lib/sync-installed.js')], {
    cwd: base, env: { ...process.env, HOME: base, USERPROFILE: base },
  }), /Preserved/);
  assert.deepEqual(readdirSync(dir).sort(), [...retired].sort());
  const result = await installSkills(root, base, [target]);
  assert.deepEqual(result.failed.sort(), [...retired].sort());
  assert.deepEqual(removeSkills(base).failed.sort(), [...retired].sort());
  for (const name of retired) assert.equal(readFileSync(join(dir, name, 'SKILL.md'), 'utf8'), 'custom workflow');
});

test('an enabled plugin suppresses only the current name once its cache is refreshed', async t => {
  const { base, mirror } = fixture(t);
  await installSkills(root, base, [target]);
  const cache = join(getClaudePluginSkillsPath(base), '1.0.0', 'skills');
  mkdirSync(join(cache, retired[0]), { recursive: true });
  writeFileSync(join(base, '.claude/settings.json'), JSON.stringify({ enabledPlugins: { [CLAUDE_PLUGIN_KEY]: true } }));
  assert.deepEqual((await createSkillSymlinks(mirror, [target], base)).linked, [target]);
  mkdirSync(join(cache, target));
  assert.deepEqual((await createSkillSymlinks(mirror, [target], base)).skipped, [target]);
  assert.ok(!existsSync(join(mirror, target)));
});

function oldLinks({ dir, mirror }, name) {
  mkdirSync(dir, { recursive: true });
  mkdirSync(mirror, { recursive: true });
  symlinkSync(join(root, 'skills', name), join(dir, name), 'dir');
  symlinkSync(join(dir, name), join(mirror, name), 'dir');
}

for (const name of retired) {
  test(`local CLI migrates ${name} and preserves the home scope and foreign entries`, async t => {
    const local = fixture(t);
    const { base, dir, mirror } = local;
    const home = join(base, 'home');
    const bin = join(root, 'bin', CLAUDE_PLUGIN_NAME + '.js');
    mkdirSync(join(getAgentsSkillsDir(home), name), { recursive: true });
    mkdirSync(join(dir, 'foreign'), { recursive: true });
    oldLinks(local, name);
    assert.deepEqual(installedSelection(base), [target]);
    await run(process.execPath, [bin, 'update', '--local'], {
      cwd: base, env: { ...process.env, HOME: home, USERPROFILE: home,
        [CLAUDE_PLUGIN_NAME.toUpperCase() + '_TEST_NPM_LATEST_VERSION']: PACKAGE_VERSION },
    });
    assert.deepEqual(readdirSync(dir).sort(), ['foreign', target].sort());
    assert.deepEqual(readdirSync(mirror), [target]);
    assert.ok(existsSync(join(mirror, target, 'SKILL.md')));
    assert.deepEqual(installedSelection(base), [target]);
    assert.deepEqual(readdirSync(getAgentsSkillsDir(home)), [name]);
  });
}

test('automatic sync migrates an old-only selection with its Claude mirror exactly once', async t => {
  const local = fixture(t);
  const { base, dir, mirror } = local;
  for (const name of retired) oldLinks(local, name);
  for (let i = 0; i < 2; i++) {
    await run(process.execPath, [join(root, 'lib/sync-installed.js')], {
      cwd: base, env: { ...process.env, HOME: base, USERPROFILE: base },
    });
    for (const path of [dir, mirror]) {
      assert.deepEqual(readdirSync(path), [target]);
      assert.ok(existsSync(join(path, target, 'SKILL.md')));
    }
  }
});

test('a missing or blocked destination preserves the old installation', async t => {
  const local = fixture(t);
  const { base, dir } = local;
  oldLinks(local, retired[0]);
  await assert.rejects(installSkills(join(base, 'absent'), base, [target]), /Missing skill source/);
  assert.deepEqual(readdirSync(dir), [retired[0]]);
  mkdirSync(join(dir, target));
  writeFileSync(join(dir, target, 'SKILL.md'), 'custom workflow');
  await assert.rejects(installSkills(root, base, [target]), /Preserved/);
  assert.deepEqual(readdirSync(dir).sort(), [target, retired[0]].sort());
});

test('uninstall removes both generations only in the selected scope', async t => {
  const local = fixture(t);
  const other = fixture(t);
  await installSkills(root, local.base, [target]);
  oldLinks(local, retired[0]);
  await installSkills(root, other.base, [target]);
  assert.deepEqual(removeSkills(local.base).removed.sort(), [target, retired[0]].sort());
  assert.deepEqual(installedSelection(other.base), [target]);
  assert.deepEqual(readdirSync(local.dir), []);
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
