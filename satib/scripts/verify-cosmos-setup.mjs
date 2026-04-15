import { access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptFilePath = fileURLToPath(import.meta.url);
const scriptDir = path.dirname(scriptFilePath);
const projectRoot = path.resolve(scriptDir, '..');
const importsPath = path.join(projectRoot, 'cosmos.imports.ts');

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  if (process.cwd() !== projectRoot) {
    console.warn(
      `[cosmos:verify] Running outside satib root (${process.cwd()}). Verifying against ${projectRoot}.`
    );
  }

  const hasImports = await exists(importsPath);

  if (!hasImports) {
    console.error(
      [
        '[cosmos:verify] Missing cosmos.imports.ts.',
        'Start Cosmos runtime once (ios:cosmos/android:cosmos/start:cosmos) to generate imports.',
        'Then restart `pnpm run cosmos`.',
      ].join(' ')
    );
    process.exit(1);
    return;
  } else {
    console.log('[cosmos:verify] cosmos.imports.ts detected.');
  }

  console.log(
    '[cosmos:verify] Reminder: run Expo with ios:cosmos/android:cosmos (not ios/android) for fixture runtime.'
  );
}

main().catch((error) => {
  console.error('[cosmos:verify] Failed to verify Cosmos setup:', error);
  process.exit(1);
});
