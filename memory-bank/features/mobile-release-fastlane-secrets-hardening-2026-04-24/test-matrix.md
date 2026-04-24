# Test matrix: mobile-release-fastlane-secrets-hardening-2026-04-24

## Unit tests (scripts)

- `validate-signing-manifest`
  - missing env
  - missing file
  - bad JSON
  - missing profile
  - wrong extension/type
  - permission denied
  - missing `androidReleaseKeystoreAlias`
  - missing `androidReleaseKeystoreStorePassword`
  - missing `androidReleaseKeystoreKeyPassword`
  - mismatch between `androidReleaseKeystoreName` and `androidJksPath` basename
- `check-secrets-boundary`
  - detects `.p12/.mobileprovision/.jks/google-services.json/GoogleService-Info.plist` in workspace
  - passes when files are outside workspace
- Redaction helper
  - masks absolute paths
  - does not leak `@.securuty` raw path

## Integration checks

- Wrapper order is deterministic:
  - boundary -> manifest -> build
- CI mode bypasses local manifest path.
- Local mode fails without manifest pointer.
- Local and CI cannot be active simultaneously.

## Acceptance gate (preview + production)

- A1: no env -> blocked
- A2: repo leak -> blocked
- A3: local↔CI key mapping documented and validated
- A4: logs are redacted
- A5: profile-specific manifest checks pass

## Smoke checklist

- Run local preview wrapper once.
- Run local production wrapper once.
- Verify no secret files are staged in git.
- Verify output logs contain no raw secret paths.
- Verify `.releaseKeystore` name/alias/storePass/keyPass are present and validated.
