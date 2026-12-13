# Native module release workflow

## 1. Establish the source and release convention

Read the repository instructions, README, platform manifests, build scripts/CI and recent releases. Identify the intended GitHub remote, default/release branch, requested platforms, version per platform and known build prerequisites.

```sh
SLUG=$(gh repo view --json nameWithOwner --jq .nameWithOwner)
gh api "repos/$SLUG" --jq '{full_name,default_branch,private,archived,fork}'
gh release list --repo "$SLUG" --limit 10
git status --short
git remote -v
```

Inspect a representative prior release's tag, title, notes and asset names. Reuse a consistent established convention: some modules release each platform separately; others attach several platform ZIPs to one release. Neither pattern is universal. First releases need a concrete proposed convention grounded in the module's versions and requested scope.

Build from the intended merged default branch unless the user or repository specifies a release branch/commit. Inspect remote refs read-only before approval. Fetch or fast-forward only within the approved plan. Preserve unrelated work; never reset, stash or commit it automatically. Use the existing checkout. If unrelated edits affect the build, resolve the scope with the maintainer before building.

Record the full commit SHA before building. A movable branch name is not sufficient provenance. If a later tracked source edit is needed, commit it within authorization, select the resulting SHA and rebuild before release.

## 2. Check directory readiness

Read [Module discovery](module-discovery.md) before changing metadata. It covers current official discovery rules, additive topics, English About descriptions, GitHub search verification and human Community review.

A valid fork release may remain excluded from automatic discovery. Report that separately; directory exclusion alone does not block an otherwise valid authorized release. Do not detach forks, change visibility or fabricate native-platform folders to bypass filters.

## 3. Prepare and approve the plan

Apply [recovery](recovery.md) before [versioning](versioning.md). Read pending diffs, untracked files and commits since each relevant platform tag. Propose semantic commits grouped by purpose with exact paths. Include feature, fix, docs, test, build, CI and refactor changes. Exclude credentials, scratch files, unrelated binaries and other people's work explicitly. Preserve the index. Diagnose conflicts and unfinished merges or rebases before proceeding.

Prepare version and lockfile edits, README, documentation, installation examples and CHANGELOG in the project's language. Promote Unreleased or insert a dated section with the applicable Added, Changed, Fixed and Removed groups. Preserve history and all still-valid requirements. On a clean tree skip semantic commits. If no new work exists, proceed only for a first publication or recovery.

Plan sections 4–6 below read-only, including [build](module-build.md) checks and discovery. Follow [publication](publication.md) for the single approval block. Include a row per platform with old and new versions, reason, minimum SDK, target, build command and artifact pattern. State whether tags group platforms. Include exact notes for each release, metadata edits and any PR. Offer fast-forward only or a PR when appropriate. If the repository requires a merged release, plan integration before building. Only after approval, push the agreed branch and either fast-forward the primary branch with `git merge --ff-only` or create the approved PR with its exact title and body. Never force a merge or push. Await the merge and verify its SHA. A PR alone does not authorize publishing a different commit.

A review-only request ends with the findings. For preparation or publication, stop until the user explicitly approves the plan. Approval to prepare artifacts alone leaves all remote actions out of scope.

After approval, recheck the base, staged paths and changes. Use explicit paths and one semantic commit per approved group. Apply manifest and documentation changes, review deletions, run targeted tests, lint and mandatory gates, then commit the approved release metadata together. Do not create empty commits. Record the full SHA and execute [module-build.md](module-build.md) before publishing. Resume only missing steps during recovery.

## 4. Prepare notes and resolve tag state

Follow the repository's established notes style. Describe the shipped platform changes, version/minimum-SDK changes and compatibility limits; link the relevant PR/commit when one exists. Do not require a PR for a direct committed release, mandate checkbox bullets or invent upstream dependency changes.

After approval write the exact notes to a temporary UTF-8 file and use `--notes-file`. Keep release history out of skill resources.

Distinguish an existing **Git tag** from an existing **GitHub release**. A release may legitimately be created for an existing tag, but first verify its remote peeled commit matches the built SHA. An existing release needs a separately authorized update; do not overwrite its assets or move tags as part of creating a new release. If immutable releases are enabled, published tags/assets cannot be replaced.

Choose draft/prerelease/latest behavior from the user's intent, semantic version and repository convention. Do not mark a beta stable or replace a newer stable Latest unintentionally. Check `gh release create --help` for the installed CLI behavior.

## 5. Publish the agreed release

Apply the producer and recovery checks in [publication](publication.md). Skip manual creation if automation owns the release. Before publication, have the exact source SHA, tag/title, notes file, platform artifact paths/hashes and release flags ready. Publish only within the existing authorization. For a new tag, target the full built commit SHA. For an already verified remote tag, use `--verify-tag`.

Example shell invocation using prepared values and an explicit artifact list:

```sh
gh release create "$RELEASE_TAG" "${RELEASE_ASSETS[@]}" \
  --repo "$SLUG" \
  --target "$RELEASE_COMMIT" \
  --title "$RELEASE_TITLE" \
  --notes-file "$RELEASE_NOTES_FILE"
```

Set `RELEASE_ASSETS` to the exact requested ZIP paths. Add `--draft`, `--prerelease`, `--latest=false` or `--verify-tag` when the prepared plan requires them. Use one invocation per release grouping established above, rather than forcing one release per platform.

If an API/upload fails, inspect the resulting release and assets before retrying: failure does not prove that no remote release was created. Do not create a second tag or replace an existing artifact to hide a partial upload. Report a genuine permission/build/publication blocker with the prepared details.

## 6. Verify and report

Complete all applicable channel, workflow, log and working-tree checks in [publication](publication.md). Apply only approved metadata changes and read them back.

Read the resulting release back. Verify its public/draft status, exact tag commit, requested asset names/sizes and downloaded SHA-256 against the built packages. Authentication may hide a private release's availability to strangers; report visibility accurately.

Follow [discovery verification](module-discovery.md#verify-discovery). Report these outcomes separately:

- Release URL(s), platforms/versions, source SHA and verified assets.
- Metadata changes, GitHub search eligibility and observed directory inclusion.
- Any build, visibility, indexing or upstream refresh limitation that remains.

A topic update or successful ZIP upload is not proof that the module is already listed or endorsed by TiDev. Do not trigger an upstream refresh or send a maintainer message without task authorization.

## Sources

- [GitHub CLI release creation](https://cli.github.com/manual/gh_release_create)
- [GitHub CLI release inspection](https://cli.github.com/manual/gh_release_view)
- [Titanium module discovery and curation](https://github.com/tidev/titaniumsdk.com/blob/main/docs/module-curation.md)

Repository build/release instructions determine module-specific commands and artifacts; the linked discovery reference routes to the current generator and filters.
