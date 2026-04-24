import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { ERROR_CODES, SigningManifestError, printEvent, redactSecretsText } from './release-secrets/shared.js';
import { runCheckSecretsBoundary } from './check-secrets-boundary.js';
import { runValidateSigningManifest } from './validate-signing-manifest.js';

function parseMode(args) {
  const modeArg = args.find((arg) => arg.startsWith('--mode='));
  return modeArg ? modeArg.replace('--mode=', '') : 'local';
}

function parseProfile(args) {
  const profileArg = args.find((arg) => arg.startsWith('--profile='));
  return profileArg ? profileArg.replace('--profile=', '') : 'preview';
}

function parseBuildCommand(args, profile) {
  const delimiterIndex = args.indexOf('--');
  if (delimiterIndex >= 0 && args.length > delimiterIndex + 1) {
    return args.slice(delimiterIndex + 1).join(' ');
  }

  if (profile === 'production') {
    return 'pnpm run eas:build:prod';
  }

  if (profile === 'development') {
    return 'pnpm run eas:build:dev';
  }

  return 'pnpm run eas:build:preview';
}

function executeCommand(command) {
  const result = spawnSync(command, {
    shell: true,
    stdio: 'inherit',
    env: process.env,
  });

  if (result.status !== 0) {
    throw new SigningManifestError(
      ERROR_CODES.BUILD_COMMAND_FAILED,
      `Release command failed with status=${result.status ?? 'unknown'}`,
    );
  }
}

export function runReleaseWithLocalSecrets({ argv = process.argv.slice(2), env = process.env } = {}) {
  const mode = parseMode(argv);
  const profile = parseProfile(argv);
  const command = parseBuildCommand(argv, profile);

  printEvent('secrets.preflight.started', { mode, profile });

  if (mode === 'local') {
    runCheckSecretsBoundary({ env });
    runValidateSigningManifest({ argv: [`--profile=${profile}`], env });
  } else {
    printEvent('secrets.preflight.passed', { mode: 'ci', detail: 'local manifest checks skipped by design' });
  }

  printEvent('secrets.profile.selected', { profile, mode });
  printEvent('secrets.release.command', { command: redactSecretsText(command) });
  executeCommand(command);
}

if (process.argv[1]?.endsWith('release-with-local-secrets.js')) {
  try {
    runReleaseWithLocalSecrets();
  } catch (error) {
    printEvent('secrets.preflight.failed', {
      code: error?.code ?? ERROR_CODES.BUILD_COMMAND_FAILED,
      message: error?.message ?? 'Unknown local release wrapper failure',
    });
    process.exit(1);
  }
}
