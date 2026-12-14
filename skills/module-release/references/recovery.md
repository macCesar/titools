# Resume a release safely

Run this read-only check before inferring a bump, again before publishing and after any timeout, API error or interrupted push. Reconstruct the intended version, tag, approved notes, source SHA, channels and platform scope from repository history, remote state and the user's request. Never infer approval from an existing commit. If the target is ambiguous, finish independent checks and ask which release is intended.

Compare local commit and tag history with `git ls-remote --tags origin "refs/tags/$TAG" "refs/tags/$TAG^{}"`. Use the peeled commit for annotated tags and the direct commit for lightweight tags. Resolve local tags with `git rev-parse "refs/tags/$TAG^{commit}"`. Inspect the exact release via `gh release view "$TAG" --repo "$SLUG" --json tagName,name,body,isDraft,isPrerelease,assets,url`, the relevant workflow runs and registry versions. Distinguish confirmed absence from authentication, transport and permission errors. Drafts may not have a published tag yet.

| State | Next approved action |
| --- | --- |
| No prior attempt and new work | Plan a new version. |
| Release commit exists, missing tag | Verify version files and SHA. Resume at the missing push or tag, preserving the version. |
| Only a matching local tag exists | Push just that tag if required. |
| Matching remote tag without a release | Check the producer and in-flight jobs before creating only the missing release. |
| Existing release or draft | Compare flags, approved text and assets. Obtain specific approval for edits or promotion. Respect immutable releases. |
| Partial upload | Verify every existing asset by hash. Add only absent approved files after explicit authorization for that edit. Never use clobber. |
| CI succeeded but delivery is not visible yet | Recheck only the missing registry metadata, distribution tag or artifact. Follow [publication verification](publication.md#execution-and-verification). Report propagation as pending on timeout. Never rerun a successful publish. |
| CI failed or registry missing | Inspect failed steps and registry propagation. Retry only an authorized, safe missing stage. Never repeat an already successful publish. |
| All agreed outputs match | Report the verified result. Perform no publication writes. |
| Wrong SHA, conflicting contents or unknown state | Stop the affected operation. Report expected and observed values with links. Preserve completed work. |

Only require the outputs applicable to the approved mode. A private repository without a planned tag or a module released on only one platform is not a partial failure. New changes after a complete release follow normal versioning. Separate unrelated pending work from a recovery. Never delete, move or force-push tags, overwrite assets, or manufacture a version bump to hide a failed attempt.
