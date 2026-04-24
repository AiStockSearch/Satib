# Maps Keys Setup

Use this checklist to configure map/geocoder keys before local runs and EAS builds.

## Required env vars

Copy `satib/.env.local.example` to `satib/.env.local` and fill values:

- `EXPO_PUBLIC_YANDEX_GEOCODER_API_KEY`
- `EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY`
- `EXPO_PUBLIC_ENABLE_YANDEX_GEOCODER_IN_DEV=1` (enable Yandex geocoder in dev mode)
- `EXPO_PUBLIC_GOOGLE_MAPS_ANDROID_API_KEY`

## Local run

1. Create `satib/.env.local` from template.
2. Restart Metro/dev client after env changes.
3. Run your build command (`pnpm ios` / `pnpm android`).

## EAS build

Set the same variables in EAS Environment Variables/Secrets for each profile (`development`, `preview`, `production`), otherwise cloud build will not see them.

## Key restrictions (must-have)

### Yandex

- Restrict by app identifiers where possible.
- Separate keys for dev/prod projects.
- Enable only APIs you use (MapKit/Geocoder).
- Add quota/alerts in Yandex Cloud.

### Google Maps (Android key)

- Restrict application by package name + SHA-1/SHA-256 certificate fingerprints.
- Restrict API list to required Maps SDK endpoints only.
- Use separate keys for debug/release.
- Add quota and billing alerts.

## Security note

Variables with `EXPO_PUBLIC_` are embedded into the client bundle. Treat them as public and rely on provider-side restrictions.

## Release signing note

Map keys are public-config variables and are not signing secrets.

- Keep signing material only in local `@.securuty` manifest (`SATIB_SIGNING_MANIFEST_PATH`).
- Do not place `.p12`, `.mobileprovision`, `.jks`, `.releaseKeystore`, `google-services.json`, `GoogleService-Info.plist` in this repository.
