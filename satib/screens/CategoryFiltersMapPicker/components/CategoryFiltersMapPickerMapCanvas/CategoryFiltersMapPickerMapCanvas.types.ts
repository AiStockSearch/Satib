import type {
  CategoryFiltersMapPickerViewModel,
  MapFocusPulse,
  MapMarkerSyncPulse,
  MapRegionFitPulse,
} from '../../CategoryFiltersMapPicker.types';
import type { MapLatLngBounds } from '../../utils/mapBoundsUtils';

export type MapPickerListingPin = {
  id: string;
  latitude: number;
  longitude: number;
  priceLabel: string;
  /** Символ валюты первой точки в кластере (смешанные валюты не различаем). */
  currencySymbol?: string;
  /** Если >1 — кластерный маркер (бейдж + «от …»). */
  clusterSize?: number;
  priceSummary?: string;
};

export type CategoryFiltersMapPickerMapCanvasProps = {
  useYandexMap: boolean;
  markerLat: number;
  markerLng: number;
  markerLabel: string;
  mapFocusPulse: MapFocusPulse | null;
  /** Центрирование камеры при смене маркера без геолокации (тап, пресет, форма). */
  mapMarkerSyncPulse?: MapMarkerSyncPulse | null;
  /** Подогнать камеру под bbox (смена мок-города / геолокация в зоне города). */
  mapRegionFitPulse?: MapRegionFitPulse | null;
  mapProviderHint?: string;
  /** Подсказка про смену точки (например только тап на Яндексе). */
  mapInteractionHint?: string;
  vm: Pick<CategoryFiltersMapPickerViewModel, 'pickPointLabel' | 'myLocationLabel' | 'zoomInLabel' | 'zoomOutLabel'>;
  onPickCoordinate: (latitude: number, longitude: number) => void;
  onMyLocationPress: () => void | Promise<void>;
  onPresetCenterPress: () => void;
  /** Опорная точка для программного зума (после успешного «Моё местоположение»). */
  zoomAnchor?: { latitude: number; longitude: number } | null;
  onViewportBoundsCommit?: (bounds: MapLatLngBounds) => void;
  listingPins?: ReadonlyArray<MapPickerListingPin>;
  /** Сдвиг «хрома» карты снизу (футер экрана / пилюля списка), px. */
  mapChromeBottomInset?: number;
};
