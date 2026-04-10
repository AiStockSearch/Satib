import { centerOfBounds, isCoordinateInBounds } from './bounds';
import { clusterListingPinsAdaptive, type ClusterableListingPin } from './pins';
import type { PinControllerEvent, PinControllerState } from './pinController.types';

const DEFAULT_NEAREST_LIMIT = 3 as const;

function visiblePinIdsByBounds(
  pins: ReadonlyArray<ClusterableListingPin>,
  bounds: PinControllerState['viewportBounds']
): ReadonlySet<string> {
  if (!bounds) {
    return new Set(pins.map((pin) => pin.id));
  }
  return new Set(
    pins.filter((pin) => isCoordinateInBounds(pin.latitude, pin.longitude, bounds)).map((pin) => pin.id)
  );
}

function findPinById(pins: ReadonlyArray<ClusterableListingPin>, pinId: string | null): ClusterableListingPin | null {
  if (!pinId) return null;
  return pins.find((pin) => pin.id === pinId) ?? null;
}

function nearestIds(
  pins: ReadonlyArray<ClusterableListingPin>,
  origin: { latitude: number; longitude: number },
  limit: number
): ReadonlyArray<string> {
  if (pins.length === 0) return [];
  return [...pins]
    .sort((a, b) => {
      const da = (a.latitude - origin.latitude) ** 2 + (a.longitude - origin.longitude) ** 2;
      const db = (b.latitude - origin.latitude) ** 2 + (b.longitude - origin.longitude) ** 2;
      return da - db;
    })
    .slice(0, limit)
    .map((pin) => pin.id);
}

function focusShift(
  pins: ReadonlyArray<ClusterableListingPin>,
  currentFocusedId: string | null,
  direction: 1 | -1
): string | null {
  if (pins.length === 0) return null;
  if (!currentFocusedId) return pins[0]?.id ?? null;
  const idx = pins.findIndex((pin) => pin.id === currentFocusedId);
  if (idx < 0) return pins[0]?.id ?? null;
  const next = (idx + direction + pins.length) % pins.length;
  return pins[next]?.id ?? null;
}

function findByCoordinate(
  pins: ReadonlyArray<ClusterableListingPin>,
  latitude: number,
  longitude: number,
  toleranceDeg: number
): ClusterableListingPin | null {
  return (
    pins.find(
      (pin) =>
        Math.abs(pin.latitude - latitude) <= toleranceDeg && Math.abs(pin.longitude - longitude) <= toleranceDeg
    ) ?? null
  );
}

export function createInitialPinControllerState(
  sourcePins: ReadonlyArray<ClusterableListingPin> = []
): PinControllerState {
  const clusteredPins = clusterListingPinsAdaptive(sourcePins);
  return {
    sourcePins: [...sourcePins],
    clusteredPins,
    visiblePinIds: new Set(clusteredPins.map((pin) => pin.id)),
    selectedPinId: null,
    focusedPinId: null,
    nearestPinIds: [],
    nearestLimit: DEFAULT_NEAREST_LIMIT,
    viewportBounds: null,
    viewportCenter: null,
  };
}

export function reducePinControllerState(
  state: PinControllerState,
  event: PinControllerEvent
): PinControllerState {
  switch (event.type) {
    case 'SET_SOURCE_PINS': {
      const clusteredPins = clusterListingPinsAdaptive(event.pins);
      const visiblePinIds = visiblePinIdsByBounds(clusteredPins, state.viewportBounds);
      const selectedPin = findPinById(clusteredPins, state.selectedPinId);
      const focusedPin = findPinById(clusteredPins, state.focusedPinId);
      const nearestPinIds = state.viewportCenter
        ? nearestIds(clusteredPins, state.viewportCenter, state.nearestLimit)
        : [];
      return {
        ...state,
        sourcePins: [...event.pins],
        clusteredPins,
        visiblePinIds,
        selectedPinId: selectedPin?.id ?? null,
        focusedPinId: focusedPin?.id ?? null,
        nearestPinIds,
      };
    }
    case 'SET_VIEWPORT': {
      const viewportCenter = centerOfBounds(event.bounds);
      return {
        ...state,
        viewportBounds: event.bounds,
        viewportCenter,
        visiblePinIds: visiblePinIdsByBounds(state.clusteredPins, event.bounds),
      };
    }
    case 'SELECT_PIN':
      return {
        ...state,
        selectedPinId: event.pinId,
        focusedPinId: event.pinId,
      };
    case 'FOCUS_NEXT':
      return {
        ...state,
        focusedPinId: focusShift(state.clusteredPins, state.focusedPinId, 1),
      };
    case 'FOCUS_PREV':
      return {
        ...state,
        focusedPinId: focusShift(state.clusteredPins, state.focusedPinId, -1),
      };
    case 'AUTOFOCUS_NEAREST': {
      const nearestPinIds = nearestIds(state.clusteredPins, event.origin, event.limit);
      const focusedPinId = nearestPinIds[0] ?? null;
      return {
        ...state,
        nearestLimit: event.limit,
        nearestPinIds,
        focusedPinId,
        selectedPinId: focusedPinId,
      };
    }
    case 'SEARCH_BY_COORDINATE': {
      const pin = findByCoordinate(
        state.clusteredPins,
        event.latitude,
        event.longitude,
        event.toleranceDeg ?? 0.0008
      );
      if (!pin) return state;
      return {
        ...state,
        focusedPinId: pin.id,
        selectedPinId: pin.id,
      };
    }
    default:
      return state;
  }
}
