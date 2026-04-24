# Impact map: mobile-release-fastlane-secrets-hardening-2026-04-24

## Primary touch points

- `.gitignore`
- `.cursorignore`
- `.agentignore`
- `satib/.gitignore`
- `satib/EAS-SETUP.md`
- `satib/docs/maps-keys.md`
- `satib/app.config.ts`

## New files (planned)

- `satib/scripts/validate-signing-manifest.(js|ts)`
- `satib/scripts/check-secrets-boundary.(js|ts)`
- `satib/scripts/release-with-local-secrets.(js|ts)`

## Regression risk zones

- Build command wrappers and release scripts.
- EAS credential/setup docs consistency.
- Ignore policies and accidental secret tracking.
- Logging path redaction and CI/local mode branching.

## Out-of-scope for current RFC

- Changing app runtime auth/session flows.
- Introducing new backend API endpoints.
- Reworking map/location feature architecture.
