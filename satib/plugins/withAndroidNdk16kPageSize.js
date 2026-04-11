import configPlugins from 'expo/config-plugins.js';

const { withGradleProperties } = configPlugins;

/** NDK r28 — default linker behavior supports 16 KB max page size for native code built in-tree. */
const NDK_VERSION = '28.0.13004108';

/**
 * Ensures `ndkVersion` is set in `android/gradle.properties` after `expo prebuild`
 * (16 KB page size / ELF alignment for locally compiled `.so`).
 */
const withAndroidNdk16kPageSize = (config) =>
  withGradleProperties(config, (cfg) => {
    const entries = cfg.modResults;
    const ndkKey = 'ndkVersion';
    const idx = entries.findIndex((e) => e.type === 'property' && e.key === ndkKey);
    const prop = { type: 'property', key: ndkKey, value: NDK_VERSION };
    if (idx >= 0) {
      entries[idx] = prop;
    } else {
      entries.push(prop);
    }
    return cfg;
  });

export default withAndroidNdk16kPageSize;
