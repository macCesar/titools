---
name: module-release
description: 'Use only when the user explicitly invokes $module-release, /module-release or the module-release skill by name for a Titanium native module. Excludes app stores, Titanium SDK and TiTools package releases.'
---

# Titanium native module release

This is an explicit-only skill. A generic request that merely discusses releases, builds, tags or directory listings never starts this workflow. Require the current user's explicit invocation by name, including the deprecated alias `ti-create-release`. Research agents may read the technical references without initiating a release.

Accept optional `ios`, `android` and one of `patch`, `minor`, `major` in either order, for example `$module-release ios minor`. Preserve natural-language constraints and existing conventions for forks and single-platform modules. Resolve conflicting inputs before affected actions. Never release an app, Titanium SDK or TiTools itself here.

## Required workflow

1. Read [workflow](references/workflow.md), [recovery](references/recovery.md), [versioning](references/versioning.md), [build checks](references/module-build.md), [discovery](references/module-discovery.md) and [publication](references/publication.md) before planning. Resolve all paths from this skill.
2. Review the current repository and remote state read-only. A readiness review ends with findings. For a release or preparation, present one consolidated plan with the full proposed public text and stop.
3. Wait for explicit approval of the exact plan before any file, build, Git, metadata or publication changes. Execute only approved steps and verify every affected platform, publication channel and discovery outcome. Preserve stricter repository rules.
