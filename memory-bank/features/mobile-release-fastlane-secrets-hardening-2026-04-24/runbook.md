# Runbook: mobile-release-fastlane-secrets-hardening-2026-04-24

## Purpose

Debug and operate local secure release flow with `@.securuty` manifest boundary.

## Local prerequisites

1. Create/update `@.securuty/manifest.json`.
2. Export pointer:
   - `SATIB_SIGNING_MANIFEST_PATH=/absolute/path/to/@.securuty/manifest.json`
3. Ensure workspace has no signing files.
4. Verify Android release keystore fields in manifest:
   - `androidReleaseKeystoreName` (usually `.releaseKeystore`)
   - `androidReleaseKeystoreAlias`
   - `androidReleaseKeystoreStorePassword`
   - `androidReleaseKeystoreKeyPassword`

## Execution order

1. `check-secrets-boundary`
2. `validate-signing-manifest`
3. `release-with-local-secrets`

## Typical failures

- `ENV_MISSING` -> pointer is not exported.
- `MANIFEST_NOT_FOUND` -> wrong path or file moved.
- `MANIFEST_INVALID` -> JSON/schema error.
- `PROFILE_MISSING` -> target profile absent.
- `MANIFEST_INVALID` -> `.releaseKeystore` name/alias/pass fields missing or inconsistent.
- `SECRET_PATH_VIOLATION` -> signing file found in workspace.
- `PERMISSION_DENIED` -> local file ACL issue.

## Logging rules

- Use only event codes.
- Redact absolute paths.
- Never print secret payloads.

## CI note

- CI does not read local manifest.
- CI uses EAS/CI secrets mapped by `contracts.md` table.
