import { createHash } from 'node:crypto';
import { existsSync, lstatSync, readdirSync, readFileSync, readlinkSync, realpathSync, statSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SKILLS, LEGACY_SKILLS, SKILL_ALIASES, SKILL_RENAMES, PRE_ALIAS_DIGESTS, getAgentsSkillsDir,
} from './config.js';

const bundled = fileURLToPath(new URL('../skills/', import.meta.url));

export function validateAliases(aliases, skills, retired) {
  for (const [alias, target] of Object.entries(aliases)) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(alias) || skills.includes(alias) ||
        retired.includes(alias) || retired.includes(target) || !skills.includes(target) ||
        Object.hasOwn(aliases, target)) {
      throw new Error(`Invalid skill alias: ${alias} -> ${target}`);
    }
  }
}
validateAliases(SKILL_ALIASES, SKILLS, LEGACY_SKILLS);

export function canonicalSkills(names) {
  return [...new Set(names.map(name => Object.hasOwn(SKILL_ALIASES, name) ? SKILL_ALIASES[name] : name))];
}

export function expandSkills(names) {
  const selected = canonicalSkills(names);
  return [...selected, ...Object.keys(SKILL_ALIASES).filter(alias => selected.includes(SKILL_ALIASES[alias]))];
}

// Read old names only from disk. A development link can already be dangling
// when a checkout moves its source directory during an upgrade.
export function selectionAt(dir) {
  const selected = expandSkills(SKILLS).filter(name => existsSync(join(dir, name)));
  for (const [oldName, target] of Object.entries(SKILL_RENAMES)) {
    const path = join(dir, oldName);
    if (lstatSync(path, { throwIfNoEntry: false }) && canManageSkill(path, oldName)) {
      selected.push(target);
    }
  }
  return canonicalSkills(selected);
}

export function installedSelection(baseDir) {
  return selectionAt(getAgentsSkillsDir(baseDir));
}

function digest(dir) {
  const hash = createHash('sha256');
  const files = [];
  function visit(path, prefix) {
    for (const item of readdirSync(path, { withFileTypes: true })) {
      const key = prefix + item.name;
      if (item.isDirectory()) visit(join(path, item.name), key + '/');
      else if (item.isFile()) files.push(key);
      else throw new Error('Unexpected entry in skill copy');
    }
  }
  visit(dir, '');
  for (const key of files.sort()) {
    hash.update(key + '\0').update(createHash('sha256').update(readFileSync(join(dir, key))).digest());
  }
  return hash.digest('hex');
}

// Resolve parent directories only. The leaf may have moved or disappeared,
// and macOS exposes temporary directories via both /var and /private/var.
function sameEntry(a, b) {
  if (a === b) return true;
  if (basename(a) !== basename(b)) return false;
  try {
    return realpathSync(dirname(a)) === realpathSync(dirname(b));
  } catch {
    return false;
  }
}

// Rename collisions are possible with independently installed skills (especially
// "release"). Only replace our own development links, mirrors and exact copies.
export function canManageSkill(path, name) {
  if (!Object.hasOwn(PRE_ALIAS_DIGESTS, name) &&
      !Object.hasOwn(SKILL_ALIASES, name) && !Object.values(SKILL_ALIASES).includes(name)) return true;
  const entry = lstatSync(path, { throwIfNoEntry: false });
  if (!entry) return true;
  const source = join(bundled, name);
  try {
    if (entry.isSymbolicLink()) {
      const dest = resolve(dirname(path), readlinkSync(path));
      const mirror = resolve(dirname(path), '../../.agents/skills', name);
      if (!sameEntry(resolve(path), mirror) && sameEntry(dest, mirror)) return true;
      if (sameEntry(dest, resolve(source))) return true;
      const actual = statSync(dest);
      const expected = statSync(source);
      return actual.dev === expected.dev && actual.ino === expected.ino;
    }
    if (!entry.isDirectory()) return false;
    if (readdirSync(path).length === 0) return true;
    const actual = digest(path);
    return PRE_ALIAS_DIGESTS[name]?.includes(actual) || (existsSync(source) && actual === digest(source));
  } catch {
    return false;
  }
}
