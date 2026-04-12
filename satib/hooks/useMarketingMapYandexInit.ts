import { useEffect, useMemo } from 'react';
import YaMap from 'react-native-yamap';

import { resolveUseYandexMap } from '@/screens/CategoryFiltersMapPicker/utils/mapPickerEnginePolicy';

let marketingMapYandexKitInitialized = false;

/**
 * Ensures MapKit is initialized once when Yandex maps are enabled for marketing screens.
 * Returns whether the app should treat Yandex native maps as available (trimmed API key).
 */
export function useMarketingMapYandexInit(): boolean {
  const yandexApiKey = process.env.EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY ?? '';
  const trimmed = yandexApiKey.trim();
  const useYandexMap = useMemo(
    () => resolveUseYandexMap({ source: 'yandex', yandexApiKeyTrimmed: trimmed }),
    [trimmed],
  );

  useEffect(() => {
    if (!useYandexMap || marketingMapYandexKitInitialized) return;
    marketingMapYandexKitInitialized = true;
    void YaMap.init(trimmed);
  }, [trimmed, useYandexMap]);

  return useYandexMap;
}
