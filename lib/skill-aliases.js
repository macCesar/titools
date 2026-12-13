import { createHash } from 'node:crypto';
import { existsSync, lstatSync, readdirSync, readFileSync, readlinkSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SKILLS, LEGACY_SKILLS, SKILL_ALIASES, PRE_ALIAS_DIGESTS, getAgentsSkillsDir,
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

// A partial installation is a user selection. Never install unrelated skills
// just because the only installed entry uses its previous name.
export function installedSelection(baseDir) {
  const dir = getAgentsSkillsDir(baseDir);
  return canonicalSkills(expandSkills(SKILLS).filter(name => existsSync(join(dir, name))));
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
      if (resolve(path) !== mirror && dest === mirror) return true;
      if (dest === resolve(source)) return true;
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
