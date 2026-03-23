export type MapSourceSelectionEffect =
  | { type: 'open-location-list' }
  | { type: 'set-geolocation' }
  | { type: 'open-map-picker'; source: 'yandex' | 'webview' };

export function resolveMapSourceSelection(selectedId: string): MapSourceSelectionEffect {
  if (selectedId === 'list') return { type: 'open-location-list' };
  if (selectedId === 'geo') return { type: 'set-geolocation' };
  if (selectedId === 'yandex-map') return { type: 'open-map-picker', source: 'yandex' };
  return { type: 'open-map-picker', source: 'webview' };
}
