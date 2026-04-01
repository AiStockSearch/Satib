import type { ExpoConfig } from 'expo/config';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const appJson = require('./app.json');
const baseConfig = appJson.expo as ExpoConfig;

const googleMapsAndroidKey = process.env.EXPO_PUBLIC_GOOGLE_MAPS_ANDROID_API_KEY ?? '';

const config: ExpoConfig = {
  ...baseConfig,
  ios: {
    ...baseConfig.ios,
    googleServicesFile: './GoogleService-Info.plist',
  },
  extra: {
    ...baseConfig.extra,
    yandexMapKitApiKey: process.env.EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY ?? baseConfig.extra?.yandexMapKitApiKey,
  },
  android: {
    ...baseConfig.android,
    googleServicesFile: './google-services.json',
    config: {
      ...(baseConfig.android as { config?: { googleMaps?: { apiKey: string } } } | undefined)?.config,
      ...(googleMapsAndroidKey.trim().length > 0
        ? { googleMaps: { apiKey: googleMapsAndroidKey.trim() } }
        : {}),
    },
  },
  plugins: [...(baseConfig.plugins ?? []), './plugins/withYandexMaps.js'],
};

export default config;
