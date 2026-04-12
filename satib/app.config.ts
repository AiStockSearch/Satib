import type { ExpoConfig } from 'expo/config';

const googleMapsAndroidKey = process.env.EXPO_PUBLIC_GOOGLE_MAPS_ANDROID_API_KEY ?? '';
const yandexMapKitApiKey = process.env.EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY ?? '';

const config: ExpoConfig = {
  name: 'satib',
  slug: 'satib',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/playstore-icon.png',
  scheme: 'satib',
  userInterfaceStyle: 'automatic',
  splash: {
    image: './assets/images/playstore-icon.png',
    resizeMode: 'contain',
    backgroundColor: '#ffffff',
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
    googleServicesFile: './GoogleService-Info.plist',
  },
  android: {
    package: 'com.satib.app',
    adaptiveIcon: {
      // Aligned with easyappicon `ic_launcher_background` (#ffffff) + foreground layer
      backgroundColor: '#ffffff',
      foregroundImage: './assets/images/android-icon-foreground.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
    googleServicesFile: './google-services.json',
    config: {
      ...(googleMapsAndroidKey.trim().length > 0
        ? { googleMaps: { apiKey: googleMapsAndroidKey.trim() } }
        : {}),
    },
  },
  web: {
    bundler: 'metro',
    output: 'single',
    favicon: './assets/images/playstore-icon.png',
  },
  extra: {
    eas: {
      projectId: '93d253ec-2989-4227-a718-f8cf35b84875',
    },
    ...(yandexMapKitApiKey.trim().length > 0 ? { yandexMapKitApiKey } : {}),
  },
  owner: 'slavagood',
  plugins: [
    './plugins/withAndroidNdk16kPageSize.js',
    'expo-web-browser',
    'expo-secure-store',
    [
      'expo-splash-screen',
      {
        image: './assets/images/playstore-icon.png',
        resizeMode: 'contain',
        backgroundColor: '#ffffff',
        dark: {
          image: './assets/images/playstore-icon.png',
          backgroundColor: '#ffffff',
        },
      },
    ],
    [
      'expo-notifications',
      {
        icon: './assets/images/notification-icon.png',
        color: '#E6F4FE',
      },
    ],
    [
      'expo-media-library',
      {
        photosPermission: 'Нужен доступ к фото, чтобы выбирать медиа и публиковать объявление.',
      },
    ],
    '@react-native-firebase/app',
    '@react-native-firebase/crashlytics',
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
          cropToolbarColor: '#000000',
        },
        dark: {
          colors: {
            cropToolbarColor: '#000000',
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
    './plugins/withYandexMaps.js',
  ],
};

export default config;
