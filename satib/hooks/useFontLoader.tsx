import { useFonts } from 'expo-font';
import { useEffect } from 'react';
import { TurboModuleRegistry } from 'react-native';

/** Не импортируем `react-native-bootsplash` напрямую: там getEnforcing и краш без нативного модуля. */
function hideBootSplashFade(): Promise<void> {
  const mod = TurboModuleRegistry.get('RNBootSplash') as
    | { hide?: (fade: boolean) => Promise<void> }
    | null
    | undefined;
  if (mod?.hide == null) return Promise.resolve();
  return mod.hide(true).catch(() => undefined);
}

export const useFontLoader = () => {
  /* eslint-disable @typescript-eslint/no-require-imports */
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),

    // Inter
    InterRegular: require('../assets/fonts/Inter-Regular.ttf'),
    InterItalic: require('../assets/fonts/Inter-Italic.ttf'),
    InterLight: require('../assets/fonts/Inter-Light.ttf'),
    InterLightItalic: require('../assets/fonts/Inter-LightItalic.ttf'),
    InterThin: require('../assets/fonts/Inter-Thin.ttf'),
    InterThinItalic: require('../assets/fonts/Inter-ThinItalic.ttf'),
    InterMedium: require('../assets/fonts/Inter-Medium.ttf'),
    InterMediumItalic: require('../assets/fonts/Inter-MediumItalic.ttf'),
    InterSemiBold: require('../assets/fonts/Inter-SemiBold.ttf'),
    InterSemiBoldItalic: require('../assets/fonts/Inter-SemiBoldItalic.ttf'),
    InterBold: require('../assets/fonts/Inter-Bold.ttf'),
    InterBoldItalic: require('../assets/fonts/Inter-BoldItalic.ttf'),
    InterBlack: require('../assets/fonts/Inter-Black.ttf'),
    InterBlackItalic: require('../assets/fonts/Inter-BlackItalic.ttf'),
    InterExtraLight: require('../assets/fonts/Inter-ExtraLight.ttf'),
    InterExtraLightItalic: require('../assets/fonts/Inter-ExtraLightItalic.ttf'),
    InterExtraBold: require('../assets/fonts/Inter-ExtraBold.ttf'),
    InterExtraBoldItalic: require('../assets/fonts/Inter-ExtraBoldItalic.ttf'),

    // Inter Display
    InterDisplayRegular: require('../assets/fonts/InterDisplay-Regular.ttf'),
    InterDisplayItalic: require('../assets/fonts/InterDisplay-Italic.ttf'),
    InterDisplayLight: require('../assets/fonts/InterDisplay-Light.ttf'),
    InterDisplayLightItalic: require('../assets/fonts/InterDisplay-LightItalic.ttf'),
    InterDisplayThin: require('../assets/fonts/InterDisplay-Thin.ttf'),
    InterDisplayThinItalic: require('../assets/fonts/InterDisplay-ThinItalic.ttf'),
    InterDisplayMedium: require('../assets/fonts/InterDisplay-Medium.ttf'),
    InterDisplayMediumItalic: require('../assets/fonts/InterDisplay-MediumItalic.ttf'),
    InterDisplaySemiBold: require('../assets/fonts/InterDisplay-SemiBold.ttf'),
    InterDisplaySemiBoldItalic: require('../assets/fonts/InterDisplay-SemiBoldItalic.ttf'),
    InterDisplayBold: require('../assets/fonts/InterDisplay-Bold.ttf'),
    InterDisplayBoldItalic: require('../assets/fonts/InterDisplay-BoldItalic.ttf'),
    InterDisplayBlack: require('../assets/fonts/InterDisplay-Black.ttf'),
    InterDisplayBlackItalic: require('../assets/fonts/InterDisplay-BlackItalic.ttf'),
    InterDisplayExtraLight: require('../assets/fonts/InterDisplay-ExtraLight.ttf'),
    InterDisplayExtraLightItalic: require('../assets/fonts/InterDisplay-ExtraLightItalic.ttf'),
    InterDisplayExtraBold: require('../assets/fonts/InterDisplay-ExtraBold.ttf'),
    InterDisplayExtraBoldItalic: require('../assets/fonts/InterDisplay-ExtraBoldItalic.ttf'),
  });
  /* eslint-enable @typescript-eslint/no-require-imports */

  useEffect(() => {
    if (!loaded) return;
    void hideBootSplashFade();
  }, [loaded]);

  return { loaded, error };
};
