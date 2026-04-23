import type {
  BoundingBox,
  BoundingBoxClampLimits,
} from '@/screens/RealtyMap/domain/mapViewportGuards';
import type { AdDetailsResponseDto, MapMarker, MapPoint } from '@/api/ads/ads.types';

export type RealtyMapRegion = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

export type RealtyMapCoordinate = {
  latitude: number;
  longitude: number;
};

export const MIN_CAMERA_ZOOM = 10 as const;
export const MAX_BBOX_LAT_DELTA = 0.8 as const;
export const MAX_BBOX_LNG_DELTA = 0.8 as const;
export const REALTY_MAP_VIEWPORT_DEBOUNCE_MS = 1500 as const;

export const REALTY_MAP_BBOX_LIMITS: BoundingBoxClampLimits = {
  maxLatDelta: MAX_BBOX_LAT_DELTA,
  maxLngDelta: MAX_BBOX_LNG_DELTA,
};

export type RealtyMapControllerState = {
  mapReady: boolean;
  bboxInput: BoundingBox | null;
  debouncedBbox: BoundingBox | null;
  markerDataset: MapMarker[];
  selectedListingId: string | null;
};

export type RealtyMapControllerDebugState = {
  lastFetchBboxKey: string | null;
};

export type RealtyMapAddressOption = {
  id: string;
  label: string;
  latitude: number;
  longitude: number;
};

export type RealtyMapController = RealtyMapControllerState & {
  onMapReady: () => void;
  onMapPress?: (coordinate?: RealtyMapCoordinate) => void;
  onRegionChangeComplete: (region: RealtyMapRegion) => void;
  onActiveListingChange?: (listingId: string | null) => void;
  isAddressSearchVisible?: boolean;
  selectedAddress?: RealtyMapAddressOption | null;
  onMyLocationPress?: () => void;
  onZoomInPress?: () => void;
  onZoomOutPress?: () => void;
  onOpenAddressSearch?: () => void;
  onCloseAddressSearch?: () => void;
  onSelectAddress?: (address: RealtyMapAddressOption) => void;
  onToggleFavorite?: (listingId: string, nextIsFavorite: boolean) => Promise<boolean> | boolean;
  selectedPoint?: MapPoint | null;
  selectedCard?: AdDetailsResponseDto | null;
  isPointLoading?: boolean;
  debug: RealtyMapControllerDebugState;
};
