import type { MapLatLngBounds } from './utils/mapBoundsUtils';

export type CategoryFiltersMapPickerViewModel = {
  pickPointLabel: string;
  myLocationLabel: string;
  saveLabel: string;
  cancelLabel: string;
  zoomInLabel: string;
  zoomOutLabel: string;
  exploreSearchPlaceholder: string;
  exploreExpandHint: string;
  districtPlaceholder: string;
  cityModalTitle: string;
  districtModalTitle: string;
  locationModalCloseLabel: string;
  /** Подпись выбранной точки для a11y, когда адрес ещё пустой (на карте показывается «Я»). */
  selectedPointAccessibilityFallback: string;
  coordinateLatLabel: string;
  coordinateLngLabel: string;
  coordinateAddressLabel: string;
  /** Подсказка для Яндекс: точка только тапом по карте (без drag). */
  mapInteractionHint?: string;
};

export type MapFocusPulse = {
  token: number;
  lat: number;
  lng: number;
};

/** Пульс центрирования камеры после смены маркера (тап, пресет, ручной ввод координат). */
export type MapMarkerSyncPulse = MapFocusPulse;

/** Подогнать камеру под прямоугольник (условные «границы» мок-города). */
export type MapRegionFitPulse = {
  token: number;
  bounds: MapLatLngBounds;
};
