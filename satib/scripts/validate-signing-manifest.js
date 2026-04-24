import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import {
  ERROR_CODES,
  SigningManifestError,
  printEvent,
  readJsonFileStrict,
  redactSecretPath,
  toManifestPathFromEnv,
} from './release-secrets/shared.js';

const MANIFEST_VERSION = '1.0.0';
const PROFILES_REQUIRED = ['preview', 'production'];
const FILE_FIELD_RULES = {
  iosP12Path: ['.p12'],
  iosProvisionPath: ['.mobileprovision'],
  androidJksPath: ['.jks', '.releaseKeystore'],
  googleServicesJsonPath: ['google-services.json'],
  googleServiceInfoPlistPath: ['GoogleService-Info.plist'],
};
const ANDROID_RELEASE_FIELDS = [
  'androidReleaseKeystoreName',
  'androidReleaseKeystoreAlias',
  'androidReleaseKeystoreStorePassword',
  'androidReleaseKeystoreKeyPassword',
];

function parseProfileArg(args) {
  const profileArg = args.find((arg) => arg.startsWith('--profile='));
  return profileArg ? profileArg.replace('--profile=', '') : 'preview';
}

function assert(condition, code, message, details) {
  if (!condition) {
    throw new SigningManifestError(code, message, details);
  }
}

function ensureFileExists(filePath, fieldKey) {
  try {
    const stat = fs.statSync(filePath);
    assert(stat.isFile(), ERROR_CODES.MANIFEST_INVALID, `Secret is not a file for "${fieldKey}"`, {
      fieldKey,
      filePath: redactSecretPath(filePath),
    });
  } catch (error) {
    if (error instanceof SigningManifestError) {
      throw error;
    }

    const code = error?.code === 'EACCES' ? ERROR_CODES.PERMISSION_DENIED : ERROR_CODES.MANIFEST_INVALID;
    throw new SigningManifestError(
      code,
      `Secret file is not accessible for "${fieldKey}": ${redactSecretPath(filePath)}`,
      { fieldKey },
    );
  }
}

function validateFileField(fieldKey, fieldValue) {
  assert(typeof fieldValue === 'string' && fieldValue.length > 0, ERROR_CODES.MANIFEST_INVALID, `"${fieldKey}" must be a non-empty string`);
  assert(path.isAbsolute(fieldValue), ERROR_CODES.MANIFEST_INVALID, `"${fieldKey}" must be an absolute path`);

  const allowedRules = FILE_FIELD_RULES[fieldKey];
  const basename = path.basename(fieldValue);
  const extension = path.extname(fieldValue).toLowerCase();
  const extensionAllowed = allowedRules.some((rule) => extension === rule);
  const basenameAllowed = allowedRules.some((rule) => basename === rule);
  assert(extensionAllowed || basenameAllowed, ERROR_CODES.MANIFEST_INVALID, `"${fieldKey}" has invalid file type`);

  ensureFileExists(fieldValue, fieldKey);
}

function validateProfile(profileName, profileConfig) {
  assert(profileConfig && typeof profileConfig === 'object', ERROR_CODES.MANIFEST_INVALID, `Profile "${profileName}" must be an object`);

  for (const fieldKey of Object.keys(FILE_FIELD_RULES)) {
    validateFileField(fieldKey, profileConfig[fieldKey]);
  }

  if (PROFILES_REQUIRED.includes(profileName)) {
    for (const fieldName of ANDROID_RELEASE_FIELDS) {
      assert(
        typeof profileConfig[fieldName] === 'string' && profileConfig[fieldName].trim().length > 0,
        ERROR_CODES.MANIFEST_INVALID,
        `"${fieldName}" is required for "${profileName}" profile`,
      );
    }

    assert(
      profileConfig.androidReleaseKeystoreName === '.releaseKeystore',
      ERROR_CODES.MANIFEST_INVALID,
      '"androidReleaseKeystoreName" must be ".releaseKeystore" for release profiles',
    );

    assert(
      path.basename(profileConfig.androidJksPath) === profileConfig.androidReleaseKeystoreName,
      ERROR_CODES.MANIFEST_INVALID,
      '"androidReleaseKeystoreName" must match basename of "androidJksPath"',
    );
  }
}

export function validateSigningManifest({ manifestPath, profile = 'preview' }) {
  const manifest = readJsonFileStrict(manifestPath);
  assert(manifest && typeof manifest === 'object', ERROR_CODES.MANIFEST_INVALID, 'Manifest must be an object');
  assert(manifest.version === MANIFEST_VERSION, ERROR_CODES.MANIFEST_INVALID, `Manifest version must be "${MANIFEST_VERSION}"`);
  assert(manifest.profiles && typeof manifest.profiles === 'object', ERROR_CODES.MANIFEST_INVALID, '"profiles" must be an object');

  for (const profileName of PROFILES_REQUIRED) {
    assert(manifest.profiles[profileName], ERROR_CODES.PROFILE_MISSING, `Required profile is missing: "${profileName}"`);
  }

  const selectedProfile = manifest.profiles[profile];
  assert(selectedProfile, ERROR_CODES.PROFILE_MISSING, `Requested profile is missing: "${profile}"`);
  validateProfile(profile, selectedProfile);

  return {
    profile,
    manifestVersion: manifest.version,
    manifestPath,
    profileConfig: selectedProfile,
  };
}

export function runValidateSigningManifest({ argv = process.argv.slice(2), env = process.env } = {}) {
  const profile = parseProfileArg(argv);
  const manifestPath = toManifestPathFromEnv(env.SATIB_SIGNING_MANIFEST_PATH);
  printEvent('secrets.preflight.started', { profile, manifestPath });

  const result = validateSigningManifest({ manifestPath, profile });
  printEvent('secrets.profile.selected', { profile });
  printEvent('secrets.preflight.passed', { profile, manifestVersion: result.manifestVersion });
  return result;
}

if (process.argv[1]?.endsWith('validate-signing-manifest.js')) {
  try {
    runValidateSigningManifest();
  } catch (error) {
    const code = error?.code || ERROR_CODES.MANIFEST_INVALID;
    const safeMessage = error?.message ?? 'Unknown manifest validation failure';
    printEvent('secrets.preflight.failed', { code, message: safeMessage });
    process.exit(1);
  }
}
