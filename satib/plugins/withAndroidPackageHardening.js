import configPlugins from 'expo/config-plugins.js';
import {
  assertValidAndroidPackage,
  patchGradlePackageFields,
} from './androidPackageHardeningHelpers.js';

const { withAppBuildGradle } = configPlugins;
const { withAndroidManifest } = configPlugins;

const withAndroidPackageHardening = (config) => {
  const pkg = config?.android?.package ?? '';
  assertValidAndroidPackage(pkg);
  const withGradlePatched = withAppBuildGradle(config, (modConfig) => {
    if (modConfig.modResults?.language === 'groovy') {
      modConfig.modResults.contents = patchGradlePackageFields(modConfig.modResults.contents, pkg);
    }
    return modConfig;
  });

  return withAndroidManifest(withGradlePatched, (modConfig) => {
    modConfig.modResults.manifest.$.package = pkg;
    return modConfig;
  });
};

export default withAndroidPackageHardening;
