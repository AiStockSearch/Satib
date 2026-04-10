import type { MapLatLng, MapLatLngBounds } from './types';
import type { ClusterableListingPin } from './pins';

export type PinNearestLimit = 3 | 5 | 7 | 8;

export type PinControllerState = {
  sourcePins: ReadonlyArray<ClusterableListingPin>;
  clusteredPins: ReadonlyArray<ClusterableListingPin>;
  visiblePinIds: ReadonlySet<string>;
  selectedPinId: string | null;
  focusedPinId: string | null;
  nearestPinIds: ReadonlyArray<string>;
  nearestLimit: PinNearestLimit;
  viewportBounds: MapLatLngBounds | null;
  viewportCenter: MapLatLng | null;
};

export type PinControllerEvent =
  | { type: 'SET_SOURCE_PINS'; pins: ReadonlyArray<ClusterableListingPin> }
  | { type: 'SET_VIEWPORT'; bounds: MapLatLngBounds }
  | { type: 'SELECT_PIN'; pinId: string }
  | { type: 'FOCUS_NEXT' }
  | { type: 'FOCUS_PREV' }
  | { type: 'AUTOFOCUS_NEAREST'; origin: MapLatLng; limit: PinNearestLimit }
  | { type: 'SEARCH_BY_COORDINATE'; latitude: number; longitude: number; toleranceDeg?: number };
