import { resolveMapEngineKind } from '@/core/maps/fabric';

export type MapPickerSourceParam = 'yandex' | 'webview';

/**
 * Политика движка карты:
 * - `source === 'webview'` → всегда react-native-maps (не Яндекс).
 * - `source === 'yandex'` → YaMap только при непустом ключе MapKit; иначе fallback на RNM.
 */
export function resolveUseYandexMap(params: {
  source: MapPickerSourceParam;
  yandexApiKeyTrimmed: string;
}): boolean {
  return (
    resolveMapEngineKind({
      requestedSource: params.source,
      yandexApiKeyTrimmed: params.yandexApiKeyTrimmed,
    }) === 'yandex'
  );
}

/** Реальный источник для `pickedMap.source` и фильтров: совпадает с фактическим движком. */
export function resolvePickedMapSource(params: {
  useYandexMapActual: boolean;
}): 'yandex' | 'webview' {
  return params.useYandexMapActual ? 'yandex' : 'webview';
}

export function shouldWarnYandexUnavailable(params: {
  requestedSource: MapPickerSourceParam;
  useYandexMapActual: boolean;
}): boolean {
  return params.requestedSource === 'yandex' && !params.useYandexMapActual;
}
