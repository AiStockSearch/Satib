import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { ERROR_CODES, SigningManifestError, isInsideDir, printEvent, redactSecretPath } from './release-secrets/shared.js';

const SKIP_DIRS = new Set([
  '.git',
  'node_modules',
  '.expo',
  'dist',
  'web-build',
  'android',
  'ios',
  '.cursor',
  'memory-bank',
]);

const SECRET_FILENAMES = new Set(['google-services.json', 'GoogleService-Info.plist', '.releaseKeystore']);
const SECRET_EXTENSIONS = new Set(['.p12', '.mobileprovision', '.jks']);

function normalizeAllowedRoots(allowedRoots) {
  return (allowedRoots || []).filter(Boolean).map((root) => path.resolve(root));
}

function isSecretFile(fileName) {
  if (SECRET_FILENAMES.has(fileName)) {
    return true;
  }
  return SECRET_EXTENSIONS.has(path.extname(fileName).toLowerCase());
}

function collectViolations(rootDir, allowedRoots) {
  const violations = [];
  const stack = [rootDir];

  while (stack.length > 0) {
    const currentPath = stack.pop();
    const entries = fs.readdirSync(currentPath, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(currentPath, entry.name);
      if (entry.isDirectory()) {
        if (!SKIP_DIRS.has(entry.name)) {
          stack.push(fullPath);
        }
        continue;
      }

      if (!isSecretFile(entry.name)) {
        continue;
      }

      const allowed = allowedRoots.some((allowedRoot) => isInsideDir(fullPath, allowedRoot));
      if (!allowed) {
        violations.push(fullPath);
      }
    }
  }

  return violations;
}

export function checkSecretsBoundary({ rootDir, allowedRoots }) {
  const rootPath = path.resolve(rootDir);
  const normalizedAllowedRoots = normalizeAllowedRoots(allowedRoots);
  const violations = collectViolations(rootPath, normalizedAllowedRoots);

  if (violations.length > 0) {
    throw new SigningManifestError(
      ERROR_CODES.SECRET_PATH_VIOLATION,
      'Signing secrets detected inside workspace boundary',
      {
        violations: violations.map((filePath) => redactSecretPath(filePath)),
      },
    );
  }

  return { rootPath, checkedFiles: 'recursive', violations: [] };
}

export function runCheckSecretsBoundary({ argv = process.argv.slice(2), env = process.env } = {}) {
  const rootArg = argv.find((arg) => arg.startsWith('--root='));
  const rootDir = rootArg ? rootArg.replace('--root=', '') : process.cwd();
  const allowedManifestPath = env.SATIB_SIGNING_MANIFEST_PATH;
  const allowedRoots = [];

  if (allowedManifestPath) {
    allowedRoots.push(path.dirname(path.resolve(allowedManifestPath)));
  }

  printEvent('secrets.preflight.started', { step: 'boundary', rootDir: path.resolve(rootDir) });
  const result = checkSecretsBoundary({ rootDir, allowedRoots });
  printEvent('secrets.preflight.passed', { step: 'boundary', rootDir: result.rootPath });
  return result;
}

if (process.argv[1]?.endsWith('check-secrets-boundary.js')) {
  try {
    runCheckSecretsBoundary();
  } catch (error) {
    const code = error?.code || ERROR_CODES.SECRET_PATH_VIOLATION;
    printEvent('secrets.boundary.violation', {
      code,
      message: error?.message ?? 'Unknown boundary failure',
      violations: error?.details?.violations ?? [],
    });
    process.exit(1);
  }
}
