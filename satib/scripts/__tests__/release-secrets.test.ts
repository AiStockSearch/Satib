import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
  checkSecretsBoundary,
} from '../check-secrets-boundary.js';
import { redactSecretPath, redactSecretsText } from '../release-secrets/shared.js';
import { validateSigningManifest } from '../validate-signing-manifest.js';

function createTempDir(prefix: string) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function writeFile(targetPath: string, content = 'x') {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, content);
}

function createSigningFixture(rootDir: string) {
  const secureDir = path.join(rootDir, '.secure-fixture');
  const previewDir = path.join(secureDir, 'preview');
  const productionDir = path.join(secureDir, 'production');

  const previewFiles = {
    iosP12Path: path.join(previewDir, 'ios-preview.p12'),
    iosProvisionPath: path.join(previewDir, 'ios-preview.mobileprovision'),
    androidJksPath: path.join(previewDir, '.releaseKeystore'),
    googleServicesJsonPath: path.join(previewDir, 'google-services.json'),
    googleServiceInfoPlistPath: path.join(previewDir, 'GoogleService-Info.plist'),
  };

  const productionFiles = {
    iosP12Path: path.join(productionDir, 'ios-prod.p12'),
    iosProvisionPath: path.join(productionDir, 'ios-prod.mobileprovision'),
    androidJksPath: path.join(productionDir, '.releaseKeystore'),
    googleServicesJsonPath: path.join(productionDir, 'google-services.json'),
    googleServiceInfoPlistPath: path.join(productionDir, 'GoogleService-Info.plist'),
  };

  for (const targetPath of [...Object.values(previewFiles), ...Object.values(productionFiles)]) {
    writeFile(targetPath);
  }

  const manifestPath = path.join(secureDir, 'manifest.json');
  const manifest = {
    version: '1.0.0',
    profiles: {
      preview: {
        ...previewFiles,
        androidReleaseKeystoreName: '.releaseKeystore',
        androidReleaseKeystoreAlias: 'preview_alias',
        androidReleaseKeystoreStorePassword: 'preview_store_password',
        androidReleaseKeystoreKeyPassword: 'preview_key_password',
      },
      production: {
        ...productionFiles,
        androidReleaseKeystoreName: '.releaseKeystore',
        androidReleaseKeystoreAlias: 'prod_alias',
        androidReleaseKeystoreStorePassword: 'prod_store_password',
        androidReleaseKeystoreKeyPassword: 'prod_key_password',
      },
    },
  };

  writeFile(manifestPath, JSON.stringify(manifest, null, 2));
  return { secureDir, manifestPath };
}

describe('release secrets scripts', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('validates manifest for preview profile', () => {
    const rootDir = createTempDir('satib-signing-');
    const { manifestPath } = createSigningFixture(rootDir);

    const result = validateSigningManifest({
      manifestPath,
      profile: 'preview',
    });

    expect(result.profile).toBe('preview');
    expect(result.manifestVersion).toBe('1.0.0');
  });

  it('fails when release keystore contract is broken', () => {
    const rootDir = createTempDir('satib-signing-invalid-');
    const { manifestPath } = createSigningFixture(rootDir);
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    manifest.profiles.preview.androidReleaseKeystoreName = 'wrong.jks';
    fs.writeFileSync(manifestPath, JSON.stringify(manifest));

    expect(() =>
      validateSigningManifest({
        manifestPath,
        profile: 'preview',
      }),
    ).toThrow('"androidReleaseKeystoreName" must be ".releaseKeystore" for release profiles');
  });

  it('detects leaked signing file in workspace', () => {
    const rootDir = createTempDir('satib-boundary-');
    const { secureDir } = createSigningFixture(rootDir);
    const leakPath = path.join(rootDir, 'src', 'secrets', 'release.p12');
    writeFile(leakPath, 'leak');

    expect(() =>
      checkSecretsBoundary({
        rootDir,
        allowedRoots: [secureDir],
      }),
    ).toThrow('Signing secrets detected inside workspace boundary');
  });

  it('redacts secret paths in helper functions', () => {
    const rawPath = '/Users/demo/@.securuty/signing/manifest.json';
    const redactedPath = redactSecretPath(rawPath);
    expect(redactedPath).toContain('/@.securuty/***');
    expect(redactedPath).not.toContain('manifest.json');

    const redactedText = redactSecretsText(`Error at ${rawPath}`);
    expect(redactedText).toContain('/@.securuty/***');
    expect(redactedText).not.toContain('manifest.json');
  });
});
