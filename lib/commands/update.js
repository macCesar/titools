/**
 * Update command
 * Checks for a newer CLI version, then syncs skills and docs from the installed package
 */

import { installedSelection } from '../skill-aliases.js';
import chalk from 'chalk';
import ora from 'ora';
import {
  PACKAGE_VERSION,
  REPO_URL,
} from '../config.js';
import select from '../prompts/selectCancel.js';
import {
  detectPlatforms,
} from '../platform.js';
import { cleanupLegacyArtifacts, getSkillList } from '../cleanup.js';
import {
  installSkills,
  installAgents,
  installCommands,
  getLocalRepoDir,
} from '../installer.js';
import { agentsCommand } from './agents.js';
import {
  checkForUpdate,
  fetchLatestNpmVersion,
} from '../downloader.js';
import { createSkillSymlinks } from '../symlink.js';
import { isTitaniumProject } from '../utils.js';
import { getAgentsSkillsDir } from '../config.js';
import { existsSync } from 'fs';
import { join, resolve } from 'path';
import os from 'os';

/**
 * Check if a platform has any skill symlinks installed
 * @param {string} platformSkillsDir - Platform skills directory
 * @returns {boolean} True if any skill symlink exists
 */
function hasAnySkillSymlink(platformSkillsDir) {
  if (!platformSkillsDir || !existsSync(platformSkillsDir)) return false;
  const skillList = getSkillList();
  return skillList.some((skill) => existsSync(join(platformSkillsDir, skill)));
}

/**
 * Perform the actual update for a specific scope
 * @param {string|undefined} baseDir - Base directory (undefined = global, path = local)
 * @param {string} repoDir - Repository directory
 * @param {Object} spinner - Ora spinner instance
 * @returns {Promise<void>}
 */
async function performUpdate(baseDir, repoDir, spinner) {
  // Detect platforms with existing symlinks (only update those)
  const detectedPlatforms = detectPlatforms(baseDir);
  const platformsWithSymlinks = detectedPlatforms.filter((p) =>
    hasAnySkillSymlink(p.skillsDir)
  );

  // Install skills
  spinner.start('Syncing skills...');
  const selection = installedSelection(baseDir);
  const skillsResult = await installSkills(repoDir, baseDir, selection);
  if (skillsResult.failed.length) throw new Error(`Failed to update: ${skillsResult.failed.join(', ')}`);
  spinner.succeed(`${skillsResult.installed.length} skills updated`);

  // Install agents (only if Claude Code has symlinks)
  const claudePlatform = platformsWithSymlinks.find((p) => p.name === 'claude');
  if (claudePlatform) {
    spinner.start('Syncing agents...');
    const agentsResult = await installAgents(repoDir, baseDir);
    if (agentsResult.installed.length > 0) {
      spinner.succeed('Platform agents updated');
    } else {
      spinner.info('No agents to sync');
    }

    spinner.start('Syncing slash commands...');
    const commandsResult = await installCommands(repoDir, baseDir);
    if (commandsResult.installed.length > 0) {
      spinner.succeed(
        `${commandsResult.installed.length} slash command${commandsResult.installed.length !== 1 ? 's' : ''} synced`
      );
    } else if (commandsResult.skipped.length > 0) {
      spinner.info(
        `${commandsResult.skipped.length} slash command${commandsResult.skipped.length !== 1 ? 's' : ''} already provided by the marketplace plugin`
      );
    } else {
      spinner.info('No slash commands to sync');
    }
  }

  cleanupLegacyArtifacts(baseDir);

  // Update symlinks silently for platforms that already had them
  for (const platform of platformsWithSymlinks) {
    const links = await createSkillSymlinks(
      platform.skillsDir,
      selection,
      baseDir
    );
    if (links.failed.length) throw new Error(`Failed to link: ${links.failed.join(', ')}`);
  }
}

/**
 * Update command handler
 * @param {Object} options - Command options
 */
export async function updateCommand(options) {
  console.log('');
  console.log(chalk.bold.blue('Titanium SDK Skills Updater'));
  console.log('');

  const spinner = ora();

  // Determine base directory
  let baseDir = options.local ? process.cwd() : undefined;
  const hasSkillsAt = (dir) =>
    installedSelection(dir).length > 0;

  // If not explicitly local, check if local skills exist to ask user
  if (!options.local) {
    const projectDir = process.cwd();
    const isProject = isTitaniumProject(projectDir);
    // When cwd === home, "local" and "global" point to the same .agents/skills dir
    const isHomeDir = projectDir === os.homedir();
    const hasLocalSkills = !isHomeDir && isProject && hasSkillsAt(projectDir);
    const hasGlobalSkills = hasSkillsAt(undefined);

    // Only show prompt if BOTH local and global skills exist
    if (hasLocalSkills && hasGlobalSkills) {
      try {
        const scope = await select({
          message: 'Both local and global skills detected. What do you want to update:',
          choices: [
            { name: 'Global skills (user home)', value: 'global' },
            { name: 'Local skills (current project)', value: 'local' },
            { name: 'Both locations', value: 'both' },
          ],
          theme: {
            style: {
              answer: () => '',
              prefix: () => chalk.cyan('?'),
            },
          },
        });
        if (scope === 'cancel') {
          console.log('Cancelled.');
          process.exit(0);
        }
        if (scope === 'local') {
          baseDir = projectDir;
        } else if (scope === 'both') {
          baseDir = 'both';
        }
      } catch (error) {
        console.log('\nCancelled.');
        process.exit(0);
      }
    } else if (hasLocalSkills && !hasGlobalSkills) {
      // Only local skills exist, update local
      baseDir = projectDir;
    }
    // If only global skills exist, baseDir remains undefined (global)
  }

  // Display mode
  if (baseDir === 'both') {
    console.log(chalk.cyan('Mode: Updating both global and local skills'));
  } else if (baseDir) {
    console.log(chalk.cyan('Mode: Local update (current project)'));
  } else {
    console.log(chalk.cyan('Mode: Global update (user home)'));
  }
  console.log('');

  // Verify skills are installed
  if (baseDir !== 'both') {
    const skillsDir = getAgentsSkillsDir(baseDir);
    const hasSkillsInstalled = installedSelection(baseDir).length > 0;
    if (!hasSkillsInstalled) {
      console.log(chalk.yellow('No skills installed at this location.'));
      console.log('Install them first with:');
      console.log('  titools install');
      console.log('');
      console.log('Looked for skills in:');
      console.log(`  ${baseDir ? 'Local' : 'Global'}: ${skillsDir}`);
      return;
    }
  }

  // Check for updates
  spinner.start('Checking for updates...');

  try {
    const hasUpdate = await checkForUpdate(PACKAGE_VERSION);

    // If there's a newer version on npm, instruct the user to update the CLI first
    if (hasUpdate) {
      let latestVersion = '(newer)';
      try {
        latestVersion = await fetchLatestNpmVersion();
      } catch {
        // Ignore error, we already know there's an update
      }

      spinner.warn('New version available');
      console.log('');
      console.log(chalk.yellow('A newer version of titools is available on npm:'));
      console.log(`  Current: ${chalk.gray('v' + PACKAGE_VERSION)}`);
      console.log(`  Latest:  ${chalk.green(latestVersion)}`);
      console.log('');
      console.log('Update the CLI with:');
      console.log(`  ${chalk.cyan('npm update -g @maccesar/titools')}`);
      console.log('');
      console.log('After updating, run this command again:');
      console.log(`  ${chalk.cyan('titools update')}`);
      console.log('');
      return;
    }

    // CLI is up to date, now sync skills from the installed package
    spinner.succeed(`CLI is up to date (v${PACKAGE_VERSION})`);

    // Get repository directory from the installed package
    const repoDir = getLocalRepoDir();
    if (!repoDir) {
      console.log('');
      console.log(chalk.red('Error: Could not locate skills source directory.'));
      console.log('Try reinstalling with:');
      console.log(`  ${chalk.cyan('npm install -g @maccesar/titools')}`);
      return;
    }

    // Perform update(s)
    if (baseDir === 'both') {
      // Update both global and local
      console.log(chalk.bold('Updating global skills...'));
      await performUpdate(undefined, repoDir, spinner);
      console.log('');

      console.log(chalk.bold('Updating local skills...'));
      await performUpdate(process.cwd(), repoDir, spinner);
    } else {
      // Update single scope
      await performUpdate(baseDir, repoDir, spinner);
    }

    // Summary
    console.log('');
    console.log(chalk.green('✓ Update complete!'));

    // Update knowledge index in MD files if in a Titanium project
    const projectDir = resolve(process.cwd());
    if (isTitaniumProject(projectDir)) {
      const aiFiles = ['AGENTS.md', 'CLAUDE.md', 'GEMINI.md'];
      const hasAnyAiFile = aiFiles.some((file) => existsSync(join(projectDir, file)));
      if (hasAnyAiFile) {
        console.log('');
        await agentsCommand(projectDir, { onlyExisting: true, force: true });
      }
    }
    console.log('');

  } catch (error) {
    spinner.fail('Update failed');
    console.error(chalk.red(error.message));
    console.log('');
    console.log('You can try manually installing from:');
    console.log(chalk.cyan(REPO_URL));
    process.exit(1);
  }
}

export default updateCommand;
