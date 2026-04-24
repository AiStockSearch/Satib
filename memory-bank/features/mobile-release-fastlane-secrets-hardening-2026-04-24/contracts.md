# Contracts: mobile-release-fastlane-secrets-hardening-2026-04-24

## Local secret manifest contract

- Location: `@.securuty/manifest.json` (outside repo).
- Versioned schema: `version`.
- Profiles: `development`, `preview`, `production`.
- Secret path fields:
  - `iosP12Path`
  - `iosProvisionPath`
  - `androidJksPath`
  - `googleServicesJsonPath`
  - `googleServiceInfoPlistPath`
- Optional integrity:
  - `checksums[secretKey] = sha256`.

## Build pointer contract

- Repo-visible pointer only:
  - `SATIB_SIGNING_MANIFEST_PATH`.
- Forbidden:
  - secret payload in env;
  - raw path output in logs;
  - committed local secret files.

## Preflight chain contract

1. `check-secrets-boundary`  
2. `validate-signing-manifest`  
3. `release-with-local-secrets` wrapper

Order is mandatory and deterministic.

## Local vs CI contract

- Local mode:
  - uses `SATIB_SIGNING_MANIFEST_PATH` and local filesystem.
- CI mode:
  - uses EAS/CI secrets only;
  - must not depend on local path.

## Local↔CI parity mapping (draft)

| Local manifest field | CI secret key (draft) |
|----------------------|------------------------|
| `iosP12Path` | `IOS_P12_FILE` |
| `iosProvisionPath` | `IOS_MOBILEPROVISION_FILE` |
| `androidJksPath` | `ANDROID_JKS_FILE` |
| `googleServicesJsonPath` | `GOOGLE_SERVICES_JSON_FILE` |
| `googleServiceInfoPlistPath` | `GOOGLE_SERVICE_INFO_PLIST_FILE` |

## Error taxonomy contract

- `ENV_MISSING`
- `MANIFEST_NOT_FOUND`
- `MANIFEST_INVALID`
- `SECRET_PATH_VIOLATION`
- `PROFILE_MISSING`
- `PERMISSION_DENIED`

## Logging contract

- Allowed events:
  - `secrets.preflight.started`
  - `secrets.preflight.passed`
  - `secrets.preflight.failed`
  - `secrets.boundary.violation`
  - `secrets.profile.selected`
- All path values must be redacted.
