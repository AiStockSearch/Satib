# Contracts: mobile-release-fastlane-secrets-hardening-2026-04-24

## Local secret manifest contract

- Location: `@.securuty/manifest.json` (outside repo).
- Versioned schema: `version` must be exactly `1.0.0` (frozen for v1 rollout).
- Profiles: `development`, `preview`, `production`.
- Secret path fields:
  - `iosP12Path`
  - `iosProvisionPath`
  - `androidJksPath`
  - `androidReleaseKeystoreName` (expected default: `.releaseKeystore`)
  - `androidReleaseKeystoreAlias`
  - `androidReleaseKeystoreStorePassword`
  - `androidReleaseKeystoreKeyPassword`
  - `googleServicesJsonPath`
  - `googleServiceInfoPlistPath`
- Optional integrity:
  - `checksums[secretKey] = sha256`.

### Manifest schema v1.0.0 (required keys)

```json
{
  "version": "1.0.0",
  "profiles": {
    "preview": {
      "iosP12Path": "/absolute/path/to/cert.p12",
      "iosProvisionPath": "/absolute/path/to/profile.mobileprovision",
      "androidJksPath": "/absolute/path/to/.releaseKeystore",
      "androidReleaseKeystoreName": ".releaseKeystore",
      "androidReleaseKeystoreAlias": "release_alias",
      "androidReleaseKeystoreStorePassword": "store_password",
      "androidReleaseKeystoreKeyPassword": "key_password",
      "googleServicesJsonPath": "/absolute/path/to/google-services.json",
      "googleServiceInfoPlistPath": "/absolute/path/to/GoogleService-Info.plist"
    },
    "production": {}
  }
}
```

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
| `androidReleaseKeystoreName` | `ANDROID_RELEASE_KEYSTORE_NAME` |
| `androidReleaseKeystoreAlias` | `ANDROID_RELEASE_KEYSTORE_ALIAS` |
| `androidReleaseKeystoreStorePassword` | `ANDROID_RELEASE_KEYSTORE_STORE_PASSWORD` |
| `androidReleaseKeystoreKeyPassword` | `ANDROID_RELEASE_KEYSTORE_KEY_PASSWORD` |
| `googleServicesJsonPath` | `GOOGLE_SERVICES_JSON_FILE` |
| `googleServiceInfoPlistPath` | `GOOGLE_SERVICE_INFO_PLIST_FILE` |

## Android keystore validation contract

- For `preview` and `production` profiles:
  - `androidReleaseKeystoreAlias` is mandatory;
  - `androidReleaseKeystoreStorePassword` is mandatory;
  - `androidReleaseKeystoreKeyPassword` is mandatory;
  - `androidReleaseKeystoreName` must be `.releaseKeystore` unless explicitly overridden by policy.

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
