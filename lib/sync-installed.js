// Internal auto-update entry point. Run with the newly installed CLI's catalog.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { SKILLS } from './config.js';
import { installedSelection } from './skill-aliases.js';
import { getLocalRepoDir, installSkills } from './installer.js';
import { createSkillSymlinks } from './symlink.js';
import { detectPlatforms } from './platform.js';
import { cleanupLegacyArtifacts, getSkillList } from './cleanup.js';

const repoDir = getLocalRepoDir();
if (!repoDir) throw new Error('Missing bundled skills');
const current = installedSelection();
const selection = current.length ? current : SKILLS;
const result = await installSkills(repoDir, undefined, selection);
if (result.failed.length) throw new Error(`Failed to sync: ${result.failed.join(', ')}`);
cleanupLegacyArtifacts();

const detectedPlatforms = detectPlatforms();
const skillList = getSkillList({ includeLegacy: false });
for (const platform of detectedPlatforms) {
  const hasSymlinks = skillList.some((skill) =>
    existsSync(join(platform.skillsDir, skill))
  );
  if (hasSymlinks) {
    const links = await createSkillSymlinks(platform.skillsDir, selection);
    if (links.failed.length) throw new Error(`Failed to link: ${links.failed.join(', ')}`);
  }
}
