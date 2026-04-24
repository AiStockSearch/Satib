import fs from 'node:fs';
import path from 'node:path';

export const ERROR_CODES = {
  ENV_MISSING: 'ENV_MISSING',
  MANIFEST_NOT_FOUND: 'MANIFEST_NOT_FOUND',
  MANIFEST_INVALID: 'MANIFEST_INVALID',
  SECRET_PATH_VIOLATION: 'SECRET_PATH_VIOLATION',
  PROFILE_MISSING: 'PROFILE_MISSING',
  PERMISSION_DENIED: 'PERMISSION_DENIED',
  BUILD_COMMAND_FAILED: 'BUILD_COMMAND_FAILED',
};

export class SigningManifestError extends Error {
  constructor(code, message, details = {}) {
    super(message);
    this.name = 'SigningManifestError';
    this.code = code;
    this.details = details;
  }
}

export function redactSecretPath(input) {
  if (typeof input !== 'string' || input.length === 0) {
    return input;
  }

  const normalized = input.replace(/\\/g, '/');
  const secureSegment = '/@.securuty/';
  const secureIndex = normalized.indexOf(secureSegment);
  if (secureIndex >= 0) {
    return `${normalized.slice(0, secureIndex)}${secureSegment}***`;
  }

  const segments = normalized.split('/');
  if (segments.length <= 2) {
    return '***';
  }

  return `${segments.slice(0, 2).join('/')}/***`;
}

export function redactSecretsText(input) {
  if (typeof input !== 'string' || input.length === 0) {
    return input;
  }

  return input.replace(/(\/[^\s'"]*@\.securuty\/[^\s'"]+)/g, (match) => redactSecretPath(match));
}

export function printEvent(eventName, payload = {}) {
  const safePayload = Object.fromEntries(
    Object.entries(payload).map(([key, value]) => {
      if (typeof value === 'string' && (value.includes('/') || value.includes('\\'))) {
        return [key, redactSecretPath(value)];
      }
      return [key, value];
    }),
  );

  console.log(`[${eventName}] ${JSON.stringify(safePayload)}`);
}

export function toManifestPathFromEnv(manifestPathRaw) {
  if (!manifestPathRaw || typeof manifestPathRaw !== 'string') {
    throw new SigningManifestError(
      ERROR_CODES.ENV_MISSING,
      'SATIB_SIGNING_MANIFEST_PATH is required for local signing preflight',
    );
  }

  return path.resolve(manifestPathRaw);
}

export function readJsonFileStrict(filePath) {
  let content = '';
  try {
    content = fs.readFileSync(filePath, 'utf8');
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      throw new SigningManifestError(
        ERROR_CODES.MANIFEST_NOT_FOUND,
        `Signing manifest not found: ${redactSecretPath(filePath)}`,
      );
    }

    if (error && error.code === 'EACCES') {
      throw new SigningManifestError(
        ERROR_CODES.PERMISSION_DENIED,
        `Signing manifest is not readable: ${redactSecretPath(filePath)}`,
      );
    }

    throw error;
  }

  try {
    return JSON.parse(content);
  } catch {
    throw new SigningManifestError(
      ERROR_CODES.MANIFEST_INVALID,
      `Signing manifest contains invalid JSON: ${redactSecretPath(filePath)}`,
    );
  }
}

export function isInsideDir(targetPath, dirPath) {
  const normalizedTarget = path.resolve(targetPath);
  const normalizedDir = path.resolve(dirPath);
  return normalizedTarget === normalizedDir || normalizedTarget.startsWith(`${normalizedDir}${path.sep}`);
}
