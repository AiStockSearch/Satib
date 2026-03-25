import configPlugins from 'expo/config-plugins.js';

const { withAppDelegate } = configPlugins;

const YANDEX_IMPORT = '#import <YandexMapsMobile/YMKMapKitFactory.h>';

const withYandexMaps = (config) =>
  withAppDelegate(config, (configWithAppDelegate) => {
    const appDelegate = configWithAppDelegate.modResults;
    const apiKey = process.env.EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY ?? config.extra?.yandexMapKitApiKey;

    if (!apiKey) {
      return configWithAppDelegate;
    }

    if (!appDelegate.contents.includes(YANDEX_IMPORT)) {
      appDelegate.contents = appDelegate.contents.replace(
        /#import "AppDelegate\.h"/,
        `#import "AppDelegate.h"\n${YANDEX_IMPORT}`
      );
    }

    const mapKitInitialization = [
      `[YMKMapKit setApiKey:@"${apiKey}"];`,
      `[YMKMapKit setLocale:@"ru_RU"];`,
      `[YMKMapKit mapKit];`,
    ]
      .map((line) => `  ${line}`)
      .join('\n');

    if (!appDelegate.contents.includes('[YMKMapKit setApiKey:')) {
      appDelegate.contents = appDelegate.contents.replace(/(\s+)return YES;/, `\n${mapKitInitialization}\n\n$1return YES;`);
    }

    return configWithAppDelegate;
  });

export default withYandexMaps;
