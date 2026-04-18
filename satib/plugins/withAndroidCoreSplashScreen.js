import configPlugins from 'expo/config-plugins.js';

const { withAppBuildGradle } = configPlugins;

const MARKER = '// withAndroidCoreSplashScreen';

/**
 * Подключает androidx.core:core-splashscreen, чтобы при merge ресурсов находились
 * `Theme.SplashScreen` и атрибуты `windowSplashScreenBackground` / `windowSplashScreenAnimatedIcon` /
 * `postSplashScreenTheme` (иначе :app:processReleaseResources падает на release-сборке).
 */
const withAndroidCoreSplashScreen = (config) =>
  withAppBuildGradle(config, (cfg) => {
    if (cfg.modResults.language !== 'groovy') return cfg;
    let { contents } = cfg.modResults;
    if (contents.includes(MARKER) || contents.includes('androidx.core:core-splashscreen')) {
      return cfg;
    }
    const needle = 'dependencies {';
    const idx = contents.indexOf(needle);
    if (idx === -1) return cfg;
    const insertAt = idx + needle.length;
    const injection = `\n    ${MARKER}\n    implementation("androidx.core:core-splashscreen:1.0.1")`;
    cfg.modResults.contents = contents.slice(0, insertAt) + injection + contents.slice(insertAt);
    return cfg;
  });

export default withAndroidCoreSplashScreen;
