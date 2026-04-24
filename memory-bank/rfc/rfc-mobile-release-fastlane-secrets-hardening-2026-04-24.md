# RFC: Mobile Release Fastlane Secrets Hardening

**Task ID:** `mobile-release-fastlane-secrets-hardening-2026-04-24`  
**Date created:** 2026-04-24  
**Last synced:** 2026-04-24 20:45  
**Status:** `draft`  
**Complexity:** `Level 3`

**Document links:**
- **task_id:** `mobile-release-fastlane-secrets-hardening-2026-04-24`
- **RFC file:** `memory-bank/rfc/rfc-mobile-release-fastlane-secrets-hardening-2026-04-24.md` (this file)
- **Related ADR:** `memory-bank/decisions/adr-20260424-local-signing-secrets-boundary-and-build-contract.md`
- **R&D:** `memory-bank/creative/rnd-mobile-release-local-secrets-boundary-and-ci-contract-2026-04-24.md`
- **Backend / contracts:** `memory-bank/features/mobile-release-fastlane-secrets-hardening-2026-04-24/contracts.md`
- **Feature hub:** `memory-bank/features/mobile-release-fastlane-secrets-hardening-2026-04-24/README.md`
- **Product brief:** `—`
- **Impact map:** `memory-bank/features/mobile-release-fastlane-secrets-hardening-2026-04-24/impact.md`
- **Test matrix:** `memory-bank/features/mobile-release-fastlane-secrets-hardening-2026-04-24/test-matrix.md`
- **Runbook:** `memory-bank/features/mobile-release-fastlane-secrets-hardening-2026-04-24/runbook.md`
- **Engineering changelog:** `memory-bank/decisionLog.md`, `memory-bank/progress.md`
- **PR / commits:** `—`
- **Archive (when done):** `—`

---

## Summary

Задача вводит secure release boundary для mobile-сборок: signing secrets должны храниться только локально в `@.securuty` и использоваться в build-time через путь к manifest, без копирования в репозиторий.  
Контур покрывает локальный preflight, защиту от утечек в workspace, маскирование чувствительных путей в логах и раздельную модель local vs CI.  
Fastlane/EAS automation рассматривается как транспорт выполнения, а не как место хранения секретов.

---

## Business Requirements (из `/step1_business`)

- Единая точка хранения секретов: `@.securuty` (локально, вне репозитория).
- Scope v1: только signing secrets:
  - `.p12`
  - `.mobileprovision`
  - `.jks`
  - `google-services.json`
  - `GoogleService-Info.plist`
- Репозиторий хранит только process/policy/path references; бинарные секреты не трекаются.
- Build pipeline fail-fast при невалидном/недоступном local secret container.
- Доступ AI/cursor/cloud tooling к секретам исключается через boundary policy.

---

## Scope & Impact Analysis (из `/step2_scan`)

### Build topology

- Managed Expo/EAS pipeline:
  - `satib/eas.json`
  - `satib/EAS-SETUP.md`
- Отсутствует стабильный tracked native signing contract в `android/*.gradle`, `*.properties`, `ios/*.xcconfig` как первичный источник.

### Code/document touch points

- Boundary/ignore:
  - `.gitignore`
  - `.cursorignore`
  - `.agentignore`
  - `satib/.gitignore`
- Build/setup docs:
  - `satib/EAS-SETUP.md`
  - `satib/docs/maps-keys.md`
- Runtime config awareness:
  - `satib/app.config.ts` (`EXPO_PUBLIC_*` channel noted as public)

### Planned implementation points

- New scripts:
  - `satib/scripts/validate-signing-manifest.(js|ts)`
  - `satib/scripts/check-secrets-boundary.(js|ts)`
  - `satib/scripts/release-with-local-secrets.(js|ts)` (optional wrapper)

### Risks

- `EXPO_PUBLIC_*` channel is public and must not carry signing secrets.
- Local absolute paths may leak in logs without redaction.
- CI cannot access local filesystem path and needs isolated secret mapping.

---

## Data Contracts & Types (из `/step3_data`)

### Canonical storage model

- Local root: `@.securuty/signing/`
- Local manifest (non-committed): `@.securuty/manifest.json`

### Secret manifest schema

```json
{
  "version": "1.0.0",
  "profiles": {
    "development": {
      "iosP12Path": "...",
      "iosProvisionPath": "...",
      "androidJksPath": "...",
      "androidReleaseKeystoreName": ".releaseKeystore",
      "androidReleaseKeystoreAlias": "...",
      "androidReleaseKeystoreStorePassword": "...",
      "androidReleaseKeystoreKeyPassword": "...",
      "googleServicesJsonPath": "...",
      "googleServiceInfoPlistPath": "..."
    },
    "preview": {
      "iosP12Path": "...",
      "iosProvisionPath": "...",
      "androidJksPath": "...",
      "androidReleaseKeystoreName": ".releaseKeystore",
      "androidReleaseKeystoreAlias": "...",
      "androidReleaseKeystoreStorePassword": "...",
      "androidReleaseKeystoreKeyPassword": "...",
      "googleServicesJsonPath": "...",
      "googleServiceInfoPlistPath": "..."
    },
    "production": {
      "iosP12Path": "...",
      "iosProvisionPath": "...",
      "androidJksPath": "...",
      "androidReleaseKeystoreName": ".releaseKeystore",
      "androidReleaseKeystoreAlias": "...",
      "androidReleaseKeystoreStorePassword": "...",
      "androidReleaseKeystoreKeyPassword": "...",
      "googleServicesJsonPath": "...",
      "googleServiceInfoPlistPath": "..."
    }
  },
  "checksums": {
    "iosP12Path": "optional-sha256"
  }
}
```

### Path-reference contract

- Repository-safe pointer only:
  - `SATIB_SIGNING_MANIFEST_PATH=/absolute/path/to/@.securuty/manifest.json`
- Forbidden:
  - raw secret payload in env;
  - base64 secret blobs in committed scripts/docs;
  - printing raw secret paths into logs.

### Android release keystore sub-contract

- Required manifest fields for Android release signing:
  - `androidJksPath`
  - `androidReleaseKeystoreName` (default expected: `.releaseKeystore`)
  - `androidReleaseKeystoreAlias`
  - `androidReleaseKeystoreStorePassword`
  - `androidReleaseKeystoreKeyPassword`
- Validation rules:
  - `androidReleaseKeystoreName` must match basename of `androidJksPath` when explicitly set;
  - alias/store/key password cannot be empty for `preview` and `production` profiles.

### Local vs CI contract

- Local:
  1) boundary check;  
  2) manifest validate;  
  3) release wrapper execution.
- CI:
  - no dependency on local path;
  - EAS/CI secret manager only;
  - strict key parity with local manifest field names.

### API Endpoints (если применимо)

- HTTP API endpoints are not introduced in this RFC.
- Tooling surface: local scripts + EAS/Fastlane commands only.

---

## Edge Cases & Acceptance Criteria (из `/step4_edge`)

### Edge cases

- `SATIB_SIGNING_MANIFEST_PATH` missing.
- Manifest missing or permission denied.
- Manifest JSON malformed or profile section missing.
- Wrong file type/extension for signing fields.
- Signing secret appears inside workspace/repo.
- Raw absolute secret path appears in logs.
- Local and CI modes activated simultaneously.
- Requested profile missing in manifest.
- `.releaseKeystore` name/alias/password fields missing or inconsistent with `androidJksPath`.

### Error policy

- Typed errors:
  - `ENV_MISSING`
  - `MANIFEST_NOT_FOUND`
  - `MANIFEST_INVALID`
  - `SECRET_PATH_VIOLATION`
  - `PROFILE_MISSING`
  - `PERMISSION_DENIED`
- Fail-fast and non-zero exit before expensive build stage.
- Actionable but redacted diagnostics.

### Race/concurrency

- Manifest must be read-only during build.
- Mid-build secret rotation invalidates snapshot and aborts build.
- Deterministic order:
  - `boundary check -> manifest validate -> build`.

### Observability

- Safe events:
  - `secrets.preflight.started`
  - `secrets.preflight.passed`
  - `secrets.preflight.failed`
  - `secrets.boundary.violation`
  - `secrets.profile.selected`
- Mandatory path redaction for all error/log outputs.

### Acceptance criteria

- A1: Build without `SATIB_SIGNING_MANIFEST_PATH` is blocked.
- A2: Any signing secret in workspace/repo blocks pipeline.
- A3: Local manifest keys and CI secret keys documented 1:1.
- A4: No raw secret path or secret payload in logs.
- A5: Edge-case matrix passes for `preview` and `production`.
- A6: Android release contract validates `.releaseKeystore` name + alias + store/key passwords for `preview` and `production`.

---

## User Flows & Diagrams

### Canonical flow

1. Developer runs local release command.
2. Script reads `SATIB_SIGNING_MANIFEST_PATH`.
3. Boundary guard verifies no signing files in repo/workspace.
4. Manifest validator checks schema, profile keys, file existence/types.
5. Build wrapper starts EAS/Fastlane using validated references only.
6. Logs contain only redacted diagnostics and event codes.

### Diagram references

- Flow doc planned: `memory-bank/features/mobile-release-fastlane-secrets-hardening-2026-04-24/runbook.md` (debug/flow sequence in text form).
- Additional diagram artifacts: `—` (not required for current RFC draft).

---

## Architecture Decisions

- Decision 1: Local secrets boundary in `@.securuty` + path-reference build contract  
  -> ADR: `memory-bank/decisions/adr-20260424-local-signing-secrets-boundary-and-build-contract.md`
- Decision 2: Hard split between local and CI secret storage with explicit parity mapping  
  -> ADR: `memory-bank/decisions/adr-20260424-local-signing-secrets-boundary-and-build-contract.md`

---

## R&D References

- `memory-bank/creative/rnd-mobile-release-local-secrets-boundary-and-ci-contract-2026-04-24.md` — compared local-only, CI-only and hybrid boundary models; selected hybrid execution with local secure container + CI-native secret manager.

---

## Execution Plan (Microtasks)

| # | Microtask | Depends on | Owner | Status |
|---|-----------|------------|-------|--------|
| M1 | Define and freeze `manifest.json` schema `v1.0.0` | — | mobile-infra | [ ] |
| M2 | Implement `validate-signing-manifest` script (schema/profile/type/path checks) | M1 | mobile-infra | [ ] |
| M3 | Implement `check-secrets-boundary` script (workspace leak guard) | M1 | mobile-infra | [ ] |
| M4 | Implement log-redaction utility for secret paths | M2,M3 | mobile-infra | [ ] |
| M5 | Add release wrapper enforcing `boundary -> validate -> build` | M2,M3,M4 | mobile-infra | [ ] |
| M6 | Align ignore policies (`.gitignore`, `.cursorignore`, `.agentignore`, `satib/.gitignore`) | M3 | mobile-infra | [ ] |
| M7 | Update docs (`satib/EAS-SETUP.md`, `satib/docs/maps-keys.md`) with local-vs-CI split | M1,M5 | mobile-infra | [ ] |
| M8 | Create local↔CI key mapping table in contracts/runbook | M1 | mobile-infra | [ ] |
| M9 | Add tests for manifest validator + boundary guard + redaction | M2,M3,M4 | qa | [ ] |
| M10 | Run verification matrix for `preview` and `production` (including `.releaseKeystore` pass/name/alias checks) | M5,M6,M7,M8,M9 | qa | [ ] |

---

## Open Questions

- [ ] Q1: Хранить release metadata/access groups в `@.securuty` или в отдельном local store?
- [ ] Q2: Делать checksum enforcement обязательным в v1?
- [ ] Q3: Каноничный local release entrypoint: `pnpm release:local` или fastlane wrapper?

---

## Coverage Checklist

- [x] step1_business: все требования отражены
- [x] step2_scan: все затронутые файлы перечислены
- [x] step3_data: все контракты задокументированы
- [x] step4_edge: все edge cases в Acceptance Criteria
- [x] Все ADR ссылаются на RFC
- [x] Все R&D ссылаются на RFC
- [x] Блок **Document links** заполнен
- [x] **Scope & Impact Analysis** содержит конкретные touch points
- [x] Контракты имеют каноническое место (`features/.../contracts.md`)

