import type { RefObject } from 'react';

import { vs } from '@/utils/scale';

type MapView = {
  fitToCoordinates: (
    coordinates: ReactNativeMapCoordinate[],
    options: { edgePadding: { top: number; bottom: number; left: number; right: number }; animated: boolean }
  ) => void;
  animateToRegion: (
    region: {
      latitude: number;
      longitude: number;
      latitudeDelta: number;
      longitudeDelta: number;
    },
    durationMs?: number
  ) => void;
};

/** Минимальная пара широта/долгота для imperative API `react-native-maps`. */
export type ReactNativeMapCoordinate = Readonly<{ latitude: number; longitude: number }>;

export type FitReactNativeMapOptions = {
  edgePadding?: { top: number; bottom: number; left: number; right: number };
  animated?: boolean;
};

export type AnimateReactNativeMapOptions = {
  latitudeDelta?: number;
  longitudeDelta?: number;
  durationMs?: number;
};

const DEFAULT_FIT_EDGE_DP = 100;
const DEFAULT_ANIMATE_LAT_DELTA = 0.005;
const DEFAULT_ANIMATE_LNG_DELTA = 0.005;
const DEFAULT_ANIMATE_DURATION_MS = 220;

function defaultFitEdgePadding() {
  const p = vs(DEFAULT_FIT_EDGE_DP);
  return { top: p, bottom: p, left: p, right: p };
}

/** `react-native-maps` MapView: подогнать камеру под набор точек (как в маркетинговом превью или визарде). */
export function fitReactNativeMapToCoordinates(
  mapRef: RefObject<MapView | null>,
  coordinates: ReactNativeMapCoordinate[],
  options?: FitReactNativeMapOptions,
): void {
  const map = mapRef.current;
  if (!map || coordinates.length === 0) return;
  map.fitToCoordinates(coordinates, {
    edgePadding: options?.edgePadding ?? defaultFitEdgePadding(),
    animated: options?.animated ?? true,
  });
}

/** `react-native-maps` MapView: плавно приблизить к точке (общий пресет «close-up»). */
export function animateReactNativeMapToCoordinate(
  mapRef: RefObject<MapView | null>,
  coordinate: ReactNativeMapCoordinate,
  options?: AnimateReactNativeMapOptions,
): void {
  const map = mapRef.current;
  if (!map) return;
  map.animateToRegion(
    {
      latitude: coordinate.latitude,
      longitude: coordinate.longitude,
      latitudeDelta: options?.latitudeDelta ?? DEFAULT_ANIMATE_LAT_DELTA,
      longitudeDelta: options?.longitudeDelta ?? DEFAULT_ANIMATE_LNG_DELTA,
    },
    options?.durationMs ?? DEFAULT_ANIMATE_DURATION_MS,
  );
}
