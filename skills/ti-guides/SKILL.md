---
name: ti-guides
description: 'Use when working on current Titanium SDK fundamentals: environment setup, Classic or Alloy project creation and structure, tiapp.xml or timodule.xml configuration, native modules and npm dependencies, Hyperloop, app signing/distribution, Titanium CLI commands/configuration, local persistence, editor integration, released SDK compatibility and release notes. Applies when a project contains tiapp.xml, with Alloy app/ or Classic Resources/ sources. Use ti-api for individual API contracts, alloy-guides for MVC, and ti-howtos for native integrations.'
---

# ti-guides

Use current official guides maintained in [tidev/titaniumsdk.com](https://github.com/tidev/titaniumsdk.com). Discover routes through [llms.txt](https://titaniumsdk.com/llms.txt); append `.md` to guide routes. Use [14.0 API pages](https://titaniumsdk.com/docs/sdk/14.0) to browse. Patch URLs redirect to the minor line. For an exact build, match the SDK tag to the [14.0.1 registry](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/14.0.1/contents.json) or the corresponding index for the selected patch. Read rendered compatibility Markdown because raw source uses generated includes.

This skill covers the released SDK 14.0.1.GA baseline. Verify version-specific contracts against the selected SDK's declarations and implementation; SDK `main` and unversioned API pages can include changes beyond that release. Current guides can contain errors. Explain a verified discrepancy instead of copying an invalid example.

## Routes

| Task | Reference |
| --- | --- |
| Toolchains, setup, Classic/Alloy creation, first run and hardware | [hello-world.md](references/hello-world.md) |
| Source versus generated files, asset/native paths, framework choice | [application-frameworks.md](references/application-frameworks.md) |
| Native module installation/declaration and npm runtime compatibility | [commonjs-advanced.md](references/commonjs-advanced.md) |
| Properties, app files, SQLite cursors, async queries and seed migration | [advanced-data-and-images.md](references/advanced-data-and-images.md) |
| Hyperloop setup, platform guards, native require paths and bridge costs | [hyperloop-native-access.md](references/hyperloop-native-access.md) |
| Android manifest elements, merge behavior and release inspection | [android-manifest.md](references/android-manifest.md) |
| Signing, AAB/archive/IPA workflows, review and code encryption | [app-distribution.md](references/app-distribution.md) |
| Current tiapp.xml elements, ignored/removed settings and timodule.xml | [tiapp-config.md](references/tiapp-config.md) |
| Current CLI commands, automation and machine configuration | [cli-reference.md](references/cli-reference.md) |
| Released toolchain requirements and host/platform support | [compatibility-matrix.md](references/compatibility-matrix.md) |
| Current registry release notes for SDK 14.0.1 | [sdk-release-notes.md](references/sdk-release-notes.md) |
| Previous releases and SDK 14 migration | [14.0.0](references/sdk-release-notes-14.0.0.md) and [13.4.1](references/sdk-release-notes-13.4.1.md) |
| VS Code, Pulsar and JetBrains integration | [resources.md](references/resources.md) |

## Working rules

- Use Titanium localization from the first product string: `L('literal_key')`
  with `i18n/<language>/strings.xml`, and `String.format` for complete
  templates containing values. This includes controls, game HUDs, dialogs and
  accessibility. Do not invent multilingual JavaScript helpers or language
  branches. For Alloy extraction and validation read
  [localization](../alloy-guides/SKILL.md).

- Confirm Classic versus Alloy source ownership before editing. Alloy generates `Resources/`; edit `app/` instead.
- Pin SDK/module dependencies where reproducibility matters. Separate CLI requirements, SDK declarations and native-module compatibility.
- A native module needs unpacking, declaration and a require. A JavaScript dependency must fit Titanium's actual runtime/API subset rather than assuming full Node.js or browser support.
- Close SQLite cursors and database handles on success and failure. Await asynchronous work before closing resources.
- Properties and encrypted JavaScript are not secure credential storage. Keep server secrets off the device.
- Verify the final release manifest, privacy manifest placement, signing identity and actual exported artifact before submission.
- For official guide examples use modern JavaScript, semicolons, braces and spaces. Preserve a regular function when callback behavior depends on its native `this` receiver.

## Related skills

| Task | Skill |
| --- | --- |
| Alloy controllers, views, styles, models, collections and widgets | `alloy-guides` |
| Alloy CLI, build configuration and debugging | `alloy-howtos` |
| Localized product text, language files and extraction | `alloy-guides` |
| Individual Titanium API properties, methods and event contracts | `ti-api` |
| Media, notifications, maps, location and other native integrations | `ti-howtos` |
| Native module dependency updates | Use `ti-module-update` if installed separately from TiDev. For app integration, check `ti-guides` → `commonjs-advanced.md` and the selected module’s release notes. |
