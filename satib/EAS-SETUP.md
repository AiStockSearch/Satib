# EAS Setup Guide for satib

## Project Info

- **Project ID:** a21df984-91e0-430f-b508-ec2a59eeee3e
- **Organization:** fintechmustreets
- **App Name:** satib

## Quick Start

### 1. Login to EAS

```bash
pnpm exec eas login
```

### 2. Android Setup (Google Play)

#### Generate Android Keystore

```bash
pnpm exec eas build --platform android --profile preview
```

This will prompt you to:

- Create a new keystore
- Generate credentials automatically OR provide existing ones

#### Link Google Play Service Account

```bash
pnpm exec eas credentials -p android
```

- Select "Google Play Service Account"
- Upload your service account JSON file from Google Cloud Console

### 3. iOS Setup (App Store Connect)

#### Generate iOS Signing Certificates

```bash
pnpm exec eas credentials -p ios
```

- Let EAS manage credentials automatically (recommended)
- Or provide existing provisioning profiles and certificates

#### Configure iOS Build

```bash
pnpm exec eas build --platform ios --profile preview
```

## Build Profiles

### Development Build

For local testing with Expo Go or development client:

```bash
pnpm exec eas build --platform android --profile development
pnpm exec eas build --platform ios --profile development
```

### Preview Build

For testing before production (APK/IPA):

```bash
pnpm exec eas build --platform android --profile preview
pnpm exec eas build --platform ios --profile preview
```

### Production Build

For submission to app stores:

```bash
pnpm exec eas build --platform android --profile production
pnpm exec eas build --platform ios --profile production
```

## Submitting to App Stores

### Auto-submit after build

```bash
pnpm exec eas build --platform ios --profile production --auto-submit
pnpm exec eas build --platform android --profile production --auto-submit
```

### Manual submission

```bash
# Submit existing build
pnpm exec eas submit --platform ios --id <BUILD_ID>
pnpm exec eas submit --platform android --id <BUILD_ID>
```

## Build Status & Logs

### View build status

```bash
pnpm exec eas build:list
```

### View specific build logs

```bash
pnpm exec eas build:view <BUILD_ID>
```

### Cancel ongoing build

```bash
pnpm exec eas build:cancel <BUILD_ID>
```

## Credential Management

### View stored credentials

```bash
pnpm exec eas credentials --list
```

### Update credentials

```bash
pnpm exec eas credentials --platform android --clear
pnpm exec eas credentials --platform ios --clear
```

### Manage specific credential types

```bash
# Android keystore
pnpm exec eas credentials --platform android

# iOS signing
pnpm exec eas credentials --platform ios
```

## Configuration Details

### eas.json Structure

- **development**: Development client setup with M1 resource class
- **preview**: Internal testing builds (APK for Android)
- **production**: Store-ready builds with auto-submit enabled
- **Resource Classes**:
  - m1: M1 Mac (faster iOS builds)
  - medium: Standard Android build capacity

## Apple Specific: Signing Identities

### For iOS builds, you may need:

1. **Development Certificate** - for development builds
2. **Distribution Certificate** - for App Store builds
3. **Provisioning Profiles** - managed by EAS or manually
4. **Team ID** - from your Apple Developer account

EAS will handle these automatically, but you can manage them via `eas credentials`.

## Google Play Specific: Service Account

### Create service account:

1. Go to Google Cloud Console
2. Create new service account
3. Generate JSON key file
4. Download and keep secure
5. Upload via `eas credentials --platform android`

## GitHub Actions Integration

Add to `.github/workflows/eas-build.yml`:

```yaml
name: EAS Build

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install -g pnpm
      - run: pnpm install
      - run: pnpm exec eas build --platform ios --profile production --auto-submit
      - run: pnpm exec eas build --platform android --profile production --auto-submit
```

## Troubleshooting

### Build fails with credential errors

```bash
# Clear cached credentials and re-authenticate
pnpm exec eas credentials --clear
pnpm exec eas login --logout
pnpm exec eas login
```

### iOS build stuck

- Check provisioning profile expiry
- Verify Apple Developer account access
- Review EAS build logs: `pnpm exec eas build:view <BUILD_ID>`

### Android build issues

- Verify Google Play Service Account permissions
- Check Android SDK versions compatibility
- Review build artifacts in EAS dashboard

### Cannot download build from EAS

```bash
# Check your authentication
pnpm exec eas whoami

# Re-login if needed
pnpm exec eas logout
pnpm exec eas login
```

## Next Steps

1. **Development:**
   - Set up EAS Update for OTA (Over-The-Air) updates
   - Configure environment variables via EAS secrets

2. **Monitoring:**
   - Set up app monitoring with Sentry/Bugsnag
   - Configure analytics

3. **CI/CD:**
   - Connect GitHub Actions to EAS
   - Set up automatic builds on push

4. **Testing:**
   - Configure EAS Metadata for automated app store metadata

## Resources

- [EAS Build Docs](https://docs.expo.dev/build/introduction/)
- [Apple Developer](https://developer.apple.com/)
- [Google Play Console](https://play.google.com/console)
- [EAS CLI Reference](https://docs.expo.dev/eas-cli/introduction/)

## Local signing boundary (mandatory)

For local release preflight, use only path-based signing secrets from local secure storage:

- `SATIB_SIGNING_MANIFEST_PATH=/absolute/path/to/@.securuty/manifest.json`
- Run `pnpm run release:local -- --profile=preview` or `--profile=production`

### Local preflight chain

`check-secrets-boundary -> validate-signing-manifest -> eas build`

### `.releaseKeystore` contract

For `preview` and `production`, manifest must include:

- `androidJksPath` (absolute path to `.releaseKeystore`)
- `androidReleaseKeystoreName` (`.releaseKeystore`)
- `androidReleaseKeystoreAlias`
- `androidReleaseKeystoreStorePassword`
- `androidReleaseKeystoreKeyPassword`

All fields are validated fail-fast before EAS build starts.

### Local vs CI split

- **Local:** reads only `SATIB_SIGNING_MANIFEST_PATH` from local filesystem.
- **CI:** does not use local path; map secrets in CI/EAS environment with 1:1 key parity:
  - `ANDROID_RELEASE_KEYSTORE_NAME`
  - `ANDROID_RELEASE_KEYSTORE_ALIAS`
  - `ANDROID_RELEASE_KEYSTORE_STORE_PASSWORD`
  - `ANDROID_RELEASE_KEYSTORE_KEY_PASSWORD`
