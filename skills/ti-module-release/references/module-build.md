# Build and verify native module packages

## Build and inspect the requested packages

Use the repository's documented build command and selected SDK/toolchain. Custom scripts may be required for Catalyst destinations, headers or package cleanup. Do not replace them with a guessed generic command. Standard module builds commonly run `ti build -p ios --build-only` or `ti build -p android --build-only` in the matching platform directory, but verify the installed builder and repository first.

- Build only the requested/supported platforms. Single-platform releases and independently versioned Android/iOS packages are valid when intended.
- Confirm fresh output from the recorded source SHA, rather than trusting an existing `dist/` ZIP. Serialize builds when they share generated inputs or output.
- Inspect ZIP integrity, packaged manifest, module ID, platform, version, minimum SDK and required native payload. Match the manifest inside the ZIP to the intended release, not just the filename.
- Apple packages conventionally use `iphone` in filenames even when the repository directory is `ios`. Preserve the actual builder output and platform scope, including Catalyst-only restrictions.
- Record each exact artifact path and SHA-256. Avoid wildcard uploads that can include stale versions.

If one requested build fails, fix it before publishing the affected release. Do not silently reduce scope, upload a stale platform package or claim that unbuilt platforms were released.

Record the active toolchain and build start, use the existing checkout and isolate output by platform. Inspect `unzip -t "$ZIP"` and `unzip -Z1 "$ZIP"`. Identify the exact manifest entry and read it with `unzip -p "$ZIP" "$ENTRY"`. Compare moduleid, version, platform, minimum SDK and architecture support to the approved source. Inspect actual native payloads for the builder in use (Android AAR/JAR and required libraries, Apple framework or library and required slices). Reject missing, empty, conflicting or stale payloads. Use `shasum -a 256 "$ZIP"` and record byte size. If tracked code or the commit changed, rebuild the affected packages after resolving the difference.

If a release groups platforms, all must pass before publication. Keep a separate list of filenames and hashes for each independent release. Verify the downloaded ZIPs the same way.

## Optional package verifier

For the standard `modules/<platform>/<moduleid>/<version>/` layout with an explicit `minsdk`, use Python 3 with the bundled helper. Run from the skill directory with absolute archive paths. Take expected values from the approved build plan and the source manifest. Identify the required native files from the project's builder, never by choosing an arbitrary ZIP member.

```sh
python3 scripts/verify_zip.py "$ZIP" --platform "$PLATFORM" --module-id "$MODULE_ID" \
  --version "$VERSION" --min-sdk "$MIN_SDK" --payload "$NATIVE_FILE"
```

Use `iphone` for the standard iOS package directory. Repeat `--payload` for each required native file. The JSON result includes byte size and SHA-256. Run it again on the download with `--sha256 "$BUILD_HASH"`. A mismatch blocks verification. Inspect architecture and binary format separately. For other documented layouts or absent Python, use the manual checks above with equivalent evidence.
