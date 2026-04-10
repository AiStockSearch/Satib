import type { ClusterableListingPin } from './pins';
import type { PinControllerState, PinNearestLimit } from './pinController.types';

export function getNearestPins(
  state: PinControllerState,
  limit: PinNearestLimit = state.nearestLimit
): ReadonlyArray<ClusterableListingPin> {
  const ids = new Set(state.nearestPinIds.slice(0, limit));
  return state.clusteredPins.filter((pin) => ids.has(pin.id));
}

export function getPinByCoordinate(
  state: PinControllerState,
  latitude: number,
  longitude: number,
  toleranceDeg = 0.0008
): ClusterableListingPin | null {
  return (
    state.clusteredPins.find(
      (pin) =>
        Math.abs(pin.latitude - latitude) <= toleranceDeg && Math.abs(pin.longitude - longitude) <= toleranceDeg
    ) ?? null
  );
}

export function getFocusTarget(state: PinControllerState): ClusterableListingPin | null {
  if (!state.focusedPinId) return null;
  return state.clusteredPins.find((pin) => pin.id === state.focusedPinId) ?? null;
}

export function getClusteredVisiblePins(state: PinControllerState): ReadonlyArray<ClusterableListingPin> {
  if (state.visiblePinIds.size === 0) {
    return [];
  }
  return state.clusteredPins.filter((pin) => state.visiblePinIds.has(pin.id));
}
