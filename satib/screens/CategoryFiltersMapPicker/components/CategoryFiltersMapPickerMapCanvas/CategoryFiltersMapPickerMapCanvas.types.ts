import type {
  MapLatLngBounds,
  MapMarkerCardStackVm,
  MapPinFlowMode,
  MapPinSearchStage,
} from '@/core/maps/fabric';
import type {
  CategoryFiltersMapPickerViewModel,
  MapFocusPulse,
  MapMarkerSyncPulse,
  MapRegionFitPulse,
} from '../../CategoryFiltersMapPicker.types';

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
  markerLat: number;
  markerLng: number;
  markerLabel: string;
  mapFocusPulse: MapFocusPulse | null;
  /** Центрирование камеры при смене маркера без геолокации (тап, пресет, форма). */
  mapMarkerSyncPulse?: MapMarkerSyncPulse | null;
  /** Подогнать камеру под bbox (смена мок-города / геолокация в зоне города). */
  mapRegionFitPulse?: MapRegionFitPulse | null;
  mapProviderHint?: string;
  /** Подсказка про смену точки на карте. */
  mapInteractionHint?: string;
  vm: Pick<
    CategoryFiltersMapPickerViewModel,
    | 'pickPointLabel'
    | 'myLocationLabel'
    | 'zoomInLabel'
    | 'zoomOutLabel'
    | 'mapCardNoPhotoLabel'
    | 'mapCardCallLabel'
    | 'mapCardChatLabel'
    | 'mapCardFallbackTitle'
    | 'mapCardFallbackAddressLine'
  >;
  onPickCoordinate: (latitude: number, longitude: number) => void;
  onMyLocationPress: () => void | Promise<void>;
  onPresetCenterPress: () => void;
  /** Опорная точка для программного зума (после успешного «Моё местоположение»). */
  zoomAnchor?: { latitude: number; longitude: number } | null;
  onViewportBoundsCommit?: (bounds: MapLatLngBounds) => void;
  focusedListingPinId?: string | null;
  onFocusNextPin?: () => void;
  onFocusPrevPin?: () => void;
  onSelectListingPin?: (pinId: string) => void;
  listingPins?: ReadonlyArray<MapPickerListingPin>;
  markerCardStack?: MapMarkerCardStackVm;
  onMarkerCardIndexChange?: (index: number) => void;
  /** Сдвиг «хрома» карты снизу (футер экрана / пилюля списка), px. */
  mapChromeBottomInset?: number;
  topBarInputValue: string;
  topBarInputPlaceholder: string;
  topBarInputEditable: boolean;
  topBarActiveMode: MapPinFlowMode;
  topBarSearchStage: MapPinSearchStage;
  topBarBackAccessibilityLabel: string;
  topBarFilterAccessibilityLabel: string;
  onTopBarChangeQuery: (value: string) => void;
  onTopBarSubmitQuery: () => void;
  onTopBarPressBack: () => void;
  onTopBarPressFilter: () => void;
  hideTopBarFilterButton?: boolean;
};
