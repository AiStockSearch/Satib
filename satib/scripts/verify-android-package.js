import fs from 'node:fs';
import path from 'node:path';

const FORBIDDEN_MARKER = 'com.helloworld';
const EXPECTED_PACKAGE = 'com.satib.app';

function collectFiles(rootPath) {
  if (!fs.existsSync(rootPath)) return [];

  const files = [];
  const stack = [rootPath];
  while (stack.length > 0) {
    const currentPath = stack.pop();
    const entries = fs.readdirSync(currentPath, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(currentPath, entry.name);
      if (entry.isDirectory()) stack.push(fullPath);
      else files.push(fullPath);
    }
  }
  return files;
}

function runVerify() {
  const gradlePath = path.resolve('android/app/build.gradle');
  if (!fs.existsSync(gradlePath)) {
    console.error(
      `E_ANDROID_PROJECT_MISSING: ${gradlePath} not found. Run "npx expo prebuild --platform android" first.`
    );
    return 1;
  }

  const gradleText = fs.readFileSync(gradlePath, 'utf8');
  const namespaceMatch = gradleText.match(/namespace\s+['"]([^'"]+)['"]/);
  const appIdMatch = gradleText.match(/applicationId\s+['"]([^'"]+)['"]/);

  const errors = [];
  if (!namespaceMatch || namespaceMatch[1] !== EXPECTED_PACKAGE) {
    errors.push(
      `E_ANDROID_GRADLE_MISMATCH: namespace expected ${EXPECTED_PACKAGE}, got ${namespaceMatch?.[1] ?? 'missing'}`
    );
  }
  if (!appIdMatch || appIdMatch[1] !== EXPECTED_PACKAGE) {
    errors.push(
      `E_ANDROID_GRADLE_MISMATCH: applicationId expected ${EXPECTED_PACKAGE}, got ${appIdMatch?.[1] ?? 'missing'}`
    );
  }

  const generatedDir = path.resolve('android/app/build/generated');
  const generatedFiles = collectFiles(generatedDir);
  const hasEntrypointPatchHook = gradleText.includes('androidPackageHardening entrypoint patch');
  for (const filePath of generatedFiles) {
    const content = fs.readFileSync(filePath, 'utf8');
    if (content.includes(FORBIDDEN_MARKER)) {
      const relativePath = path.relative(process.cwd(), filePath);
      if (hasEntrypointPatchHook) {
        console.warn(
          `W_FORBIDDEN_PACKAGE_PENDING_PATCH: ${FORBIDDEN_MARKER} found in ${relativePath}, will be patched by generateReactNativeEntryPoint hook during Gradle build.`
        );
      } else {
        errors.push(`E_FORBIDDEN_PACKAGE_FOUND: ${FORBIDDEN_MARKER} found in ${relativePath}`);
      }
    }
  }

  if (errors.length > 0) {
    errors.forEach((message) => console.error(message));
    return 1;
  }

  console.log('android package verification passed');
  return 0;
}

process.exit(runVerify());
