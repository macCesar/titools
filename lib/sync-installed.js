// Internal auto-update entry point. Run with the newly installed CLI's catalog.
import { lstatSync } from 'node:fs';
import { join } from 'node:path';
import { SKILLS, SKILL_RENAMES, getAgentsSkillsDir } from './config.js';
import { installedSelection, selectionAt } from './skill-aliases.js';
import { getLocalRepoDir, installSkills } from './installer.js';
import { createSkillSymlinks } from './symlink.js';
import { detectPlatforms } from './platform.js';
import { cleanupLegacyArtifacts } from './cleanup.js';

const repoDir = getLocalRepoDir();
if (!repoDir) throw new Error('Missing bundled skills');
const current = installedSelection();
// A customized old entry must not turn a partial install into a full one.
if (!current.length) {
  const blocked = Object.keys(SKILL_RENAMES).find(name =>
    lstatSync(join(getAgentsSkillsDir(), name), { throwIfNoEntry: false })
  );
  if (blocked) throw new Error(`Preserved unmanaged or modified skill: ${blocked}`);
}
const selection = current.length ? current : SKILLS;
// Remember old mirrors before the installer retires their targets.
const platforms = detectPlatforms().filter(p => selectionAt(p.skillsDir).length > 0);
const result = await installSkills(repoDir, undefined, selection);
if (result.failed.length) throw new Error(`Failed to sync: ${result.failed.join(', ')}`);
cleanupLegacyArtifacts();

for (const platform of platforms) {
  const links = await createSkillSymlinks(platform.skillsDir, selection);
  if (links.failed.length) throw new Error(`Failed to link: ${links.failed.join(', ')}`);
}
