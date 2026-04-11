import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const gradleFilePath = resolve(process.cwd(), 'node_modules/react-native-yamap/android/build.gradle');

if (!existsSync(gradleFilePath)) {
  console.log('[postinstall] react-native-yamap gradle file not found, skipping patch');
  process.exit(0);
}

const source = readFileSync(gradleFilePath, 'utf8');

if (!source.includes('jcenter()')) {
  console.log('[postinstall] react-native-yamap gradle patch already applied');
  process.exit(0);
}

const patched = source.replace(/jcenter\(\)/g, 'mavenCentral()');

if (patched === source) {
  console.log('[postinstall] nothing to patch in react-native-yamap gradle file');
  process.exit(0);
}

writeFileSync(gradleFilePath, patched, 'utf8');
console.log('[postinstall] patched react-native-yamap android/build.gradle: jcenter() -> mavenCentral()');
