const ANDROID_PACKAGE_PATTERN = /^[a-zA-Z]\w*(\.[a-zA-Z]\w*)+$/;

export function assertValidAndroidPackage(pkg) {
  if (!pkg || pkg.trim().length === 0) {
    throw new Error('E_CONFIG_MISSING_ANDROID_PACKAGE: app.config.ts android.package is required');
  }
  if (!ANDROID_PACKAGE_PATTERN.test(pkg)) {
    throw new Error(`E_CONFIG_INVALID_ANDROID_PACKAGE: "${pkg}"`);
  }
}

export function patchGradlePackageFields(source, pkg) {
  let patched = source
    .replace(/namespace\s+['"][^'"]+['"]/, `namespace '${pkg}'`)
    .replace(/applicationId\s+['"][^'"]+['"]/, `applicationId '${pkg}'`);

  const hookMarker = 'androidPackageHardening entrypoint patch';
  if (!patched.includes(hookMarker)) {
    patched += `

// ${hookMarker}
tasks.matching { it.name == "generateReactNativeEntryPoint" }.configureEach {
    doLast {
        def entryPointFile = file("$buildDir/generated/autolinking/src/main/java/com/facebook/react/ReactNativeApplicationEntryPoint.java")
        if (entryPointFile.exists()) {
            entryPointFile.text = entryPointFile.text.replace("com.helloworld", "${pkg}")
        }
    }
}
`;
  }

  patched = patched.replace(
    /entryPointFile\.text = entryPointFile\.text\.replace\("([^"]+)", "([^"]+)"\)/,
    `entryPointFile.text = entryPointFile.text.replace("com.helloworld", "${pkg}")`
  );

  return patched;
}
