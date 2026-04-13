export type MapPickerSourceParam = 'webview';

export function resolveUseNativeMap(_params: {
  source: MapPickerSourceParam;
}): boolean {
  return false;
}

/** Реальный источник для `pickedMap.source` и фильтров: совпадает с фактическим движком. */
export function resolvePickedMapSource(_params: {
  useNativeMapActual: boolean;
}): 'webview' {
  return 'webview';
}

export function shouldShowFallbackMapHint(params: {
  requestedSource: MapPickerSourceParam;
  useNativeMapActual: boolean;
}): boolean {
  return !params.useNativeMapActual;
}
