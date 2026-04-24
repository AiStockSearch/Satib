import type { ExpoConfig } from 'expo/config';
import bootsplash from 'react-native-bootsplash/expo';

const googleMapsAndroidKey = process.env.EXPO_PUBLIC_GOOGLE_MAPS_ANDROID_API_KEY ?? '';

const config: ExpoConfig = {
  name: 'satib',
  slug: 'satib',
  version: '1.0.0',
  platforms: ['ios', 'android', 'web'],
  orientation: 'portrait',
  icon: './assets/images/android-icon-foreground.png',
  scheme: 'satib',
  userInterfaceStyle: 'automatic',
  splash: {
    image: './assets/images/android-icon-foreground.png',
    resizeMode: 'contain',
    backgroundColor: '#E6F4FE',
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.satib.app',
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
      NSPhotoLibraryUsageDescription: 'Нужен доступ к фото, чтобы загружать и обновлять аватар.',
      NSPhotoLibraryAddUsageDescription:
        'Нужен доступ к фото, чтобы сохранить выбранное изображение в библиотеку.',
      NSCameraUsageDescription:
        'Нужен доступ к камере для создания фото (если вы решите использовать камеру).',
    },
  },
  android: {
    package: 'com.satib.app',
    minSdkVersion: 26,
    adaptiveIcon: {
      // Aligned with easyappicon `ic_launcher_background` (#ffffff) + foreground layer
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/images/android-icon-foreground.png',
      monochromeImage: './assets/images/android-icon-foreground.png',
    },
    predictiveBackGestureEnabled: false,
    config: {
      ...(googleMapsAndroidKey.trim().length > 0
        ? { googleMaps: { apiKey: googleMapsAndroidKey.trim() } }
        : {}),
    },
  },
  web: {
    bundler: 'metro',
    output: 'single',
    favicon: './assets/images/android-icon-foreground.png',
  },
  extra: {
    eas: {
      projectId: '93d253ec-2989-4227-a718-f8cf35b84875',
    },
  },
  owner: 'slavagood',
  plugins: [
    './plugins/withAndroidPackageHardening.js',
    './plugins/withAndroidCoreSplashScreen.js',
    './plugins/withAndroidNdk16kPageSize.js',
    'expo-web-browser',
    'expo-secure-store',
    bootsplash({
      logo: './assets/images/android-icon-foreground.png',
      background: '#E6F4FE',
      // Android 12+ рекомендует иконку сплэша до ~134dp, иначе предупреждение о crop; >192dp — риск без android-ассетов у генератора.
      logoWidth: 134,
      assetsOutput: 'assets/android-icon-foreground.png',
    }),
    [
      'expo-notifications',
      {
        icon: './assets/images/android-icon-foreground.png',
        color: '#E6F4FE',
      },
    ],
    [
      'expo-media-library',
      {
        photosPermission: 'Нужен доступ к фото, чтобы выбирать медиа и публиковать объявление.',
      },
    ],
    [
      'expo-location',
      {
        locationWhenInUsePermission:
          'Нужен доступ к геолокации, чтобы поставить маркер на карте по вашему местоположению.',
      },
    ],
    [
      'expo-image-picker',
      {
        photosPermission: 'The app accesses your photos to let you share them with your friends.',
        colors: {
          cropToolbarColor: '#E6F4FE',
        },
        dark: {
          colors: {
            cropToolbarColor: '#E6F4FE',
          },
        },
      },
    ],
    [
      'expo-image',
      {
        disableLibdav1d: true,
      },
    ],
  ],
};

export default config;
