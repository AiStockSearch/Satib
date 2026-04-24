import type { CachedLocation } from '@/core/location-kit/cache/locationCacheStore';
import { locationHistoryCacheStore } from '@/core/location-kit/cache/locationCacheSingleton';
import { createOnMapReadyPipeline } from './onMapReadyPipeline';
import {
  createInitialPinControllerState,
  reducePinControllerState,
} from './pinController.reducer';
import {
  createInitialMarkerCardStackVm,
  reduceMarkerCardStackVm,
  type MapMarkerCardMachineEvent,
  type MapMarkerCardStackVm,
} from './pinFlow';
import { buildInitialRegionFromLocationKit } from './region';
import { mapDebugInfo } from './mapDebugLogger';
import type { PinControllerEvent, PinControllerState } from './pinController.types';
import type { ClusterableListingPin } from './pins';
import type { MapGeoPoint, MapRegion } from './types';

export type MapServiceState = PinControllerState & {
  markerCardStack: ReturnType<typeof createInitialMarkerCardStackVm>;
  initialRegion: MapRegion | null;
  myPinInitialCoordinate: MapGeoPoint | null;
  isMapReady: boolean;
};

type CreateMapServiceParams = {
  initialPins?: ReadonlyArray<ClusterableListingPin>;
  onRunPostReadyViewportSync?: () => void;
  debugScreen?: string;
  debugEngineKind?: string;
  readLocationCache?: (
    lat: number,
    lng: number,
    lang?: string
  ) => Pick<CachedLocation, 'lat' | 'lng'> | null;
};

type BuildInitialRegionParams = {
  routeCoordinate?: MapGeoPoint | null;
  cachedLocation?: Pick<CachedLocation, 'lat' | 'lng'> | null;
  fallbackCenter: MapGeoPoint;
  fallbackDelta?: {
    latitudeDelta: number;
    longitudeDelta: number;
  };
};

export type MapService = {
  getState: () => MapServiceState;
  subscribe: (listener: (next: MapServiceState) => void) => () => void;
  dispatchPinEvent: (event: PinControllerEvent) => void;
  dispatchMarkerCardEvent: (event: MapMarkerCardMachineEvent) => void;
  patchMarkerCardStack: (updater: (previous: MapMarkerCardStackVm) => MapMarkerCardStackVm) => void;
  setInitialRegionFromLocationKit: (params: BuildInitialRegionParams) => MapRegion;
  handleMarkerInteraction: (params: {
    pinId: string | null;
    routeCoordinate?: MapGeoPoint | null;
    cachedLocation?: Pick<CachedLocation, 'lat' | 'lng'> | null;
    fallbackCenter: MapGeoPoint;
    fallbackDelta?: {
      latitudeDelta: number;
      longitudeDelta: number;
    };
  }) => { mode: 'marker' } | { mode: 'fallback'; region: MapRegion };
  bootstrapMyPinInitialCoordinate: (params?: {
    locationCacheEntry?: Pick<CachedLocation, 'lat' | 'lng'> | null;
    seedCoordinate?: MapGeoPoint | null;
    fallback?: MapGeoPoint | null;
    lang?: string;
  }) => MapGeoPoint | null;
  enqueuePostReadyRequest: (request: { id: string; run: () => void }) => void;
  markMapReady: () => void;
  flushPostReadyRequests: () => number;
  runPostReadyViewportSync: () => void;
};

export function createMapService(params: CreateMapServiceParams = {}): MapService {
  let state: MapServiceState = {
    ...createInitialPinControllerState(params.initialPins ?? []),
    markerCardStack: createInitialMarkerCardStackVm(),
    initialRegion: null,
    myPinInitialCoordinate: null,
    isMapReady: false,
  };
  const listeners = new Set<(next: MapServiceState) => void>();
  const pipeline = createOnMapReadyPipeline({
    onRunPostReadyViewportSync: params.onRunPostReadyViewportSync,
  });
  const readLocationCache =
    params.readLocationCache ?? ((lat: number, lng: number, lang = 'ru') => locationHistoryCacheStore.getByCoordinate(lat, lng, lang));
  const debugScreen = params.debugScreen ?? 'unknown';
  const debugEngineKind = params.debugEngineKind ?? 'react-native-yamap-plus';

  const emit = () => {
    listeners.forEach((listener) => listener(state));
  };

  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    dispatchPinEvent(event) {
      state = {
        ...state,
        ...reducePinControllerState(state, event),
      };
      if (event.type === 'SELECT_PIN') {
        mapDebugInfo('selection.changed', {
          screen: debugScreen,
          engineKind: debugEngineKind,
          selectedPinId: state.selectedPinId,
          markerId: event.pinId,
        });
      }
      emit();
    },
    dispatchMarkerCardEvent(event) {
      state = {
        ...state,
        markerCardStack: reduceMarkerCardStackVm(state.markerCardStack, event),
      };
      emit();
    },
    patchMarkerCardStack(updater) {
      state = {
        ...state,
        markerCardStack: updater(state.markerCardStack),
      };
      emit();
    },
    setInitialRegionFromLocationKit(buildParams) {
      const nextRegion = buildInitialRegionFromLocationKit({
        routeCoordinate: buildParams.routeCoordinate,
        cachedLocation: buildParams.cachedLocation,
        myPinInitialCoordinate: state.myPinInitialCoordinate,
        fallbackCenter: buildParams.fallbackCenter,
        fallbackDelta: buildParams.fallbackDelta,
      });
      state = {
        ...state,
        initialRegion: nextRegion,
      };
      mapDebugInfo('initial_region.resolved', {
        screen: debugScreen,
        engineKind: debugEngineKind,
        reason: buildParams.routeCoordinate ? 'route' : buildParams.cachedLocation ? 'cache' : 'fallback',
        latitude: nextRegion.latitude,
        longitude: nextRegion.longitude,
      });
      emit();
      return nextRegion;
    },
    handleMarkerInteraction(params) {
      const pinId = params.pinId?.trim() ?? '';
      const hasPin = pinId.length > 0 && state.sourcePins.some((pin) => pin.id === pinId);

      if (hasPin) {
        state = {
          ...state,
          ...reducePinControllerState(state, { type: 'SELECT_PIN', pinId }),
        };
        emit();
        mapDebugInfo('marker.pressed', {
          screen: debugScreen,
          engineKind: debugEngineKind,
          markerKind: 'single',
          markerId: pinId,
          selectedPinId: pinId,
        });
        return { mode: 'marker' };
      }

      mapDebugInfo('marker_fallback_to_initial', {
        screen: debugScreen,
        engineKind: debugEngineKind,
        markerId: pinId || null,
        reason: 'missing_marker',
      });
      const region = this.setInitialRegionFromLocationKit({
        routeCoordinate: params.routeCoordinate,
        cachedLocation: params.cachedLocation,
        fallbackCenter: params.fallbackCenter,
        fallbackDelta: params.fallbackDelta,
      });

      return { mode: 'fallback', region };
    },
    bootstrapMyPinInitialCoordinate(bootstrapParams = {}) {
      const locationCacheEntryFromArgs = bootstrapParams.locationCacheEntry;
      const seedCoordinate = bootstrapParams.seedCoordinate;
      const fallback = bootstrapParams.fallback;
      const lang = bootstrapParams.lang ?? 'ru';
      const locationCacheEntryFromSeed =
        seedCoordinate &&
        Number.isFinite(seedCoordinate.lat) &&
        Number.isFinite(seedCoordinate.lng)
          ? readLocationCache(seedCoordinate.lat, seedCoordinate.lng, lang)
          : null;
      const fromCache =
        (locationCacheEntryFromArgs ?? locationCacheEntryFromSeed) &&
        Number.isFinite((locationCacheEntryFromArgs ?? locationCacheEntryFromSeed)!.lat) &&
        Number.isFinite((locationCacheEntryFromArgs ?? locationCacheEntryFromSeed)!.lng)
          ? {
              lat: (locationCacheEntryFromArgs ?? locationCacheEntryFromSeed)!.lat,
              lng: (locationCacheEntryFromArgs ?? locationCacheEntryFromSeed)!.lng,
            }
          : null;
      const resolved = fromCache ?? fallback ?? null;
      state = {
        ...state,
        myPinInitialCoordinate: resolved,
      };
      mapDebugInfo('my_pin.initialized', {
        screen: debugScreen,
        engineKind: debugEngineKind,
        reason: fromCache ? 'cache' : fallback ? 'fallback' : 'empty',
        latitude: resolved?.lat ?? null,
        longitude: resolved?.lng ?? null,
      });
      emit();
      return resolved;
    },
    enqueuePostReadyRequest: (request) => {
      pipeline.enqueuePostReadyRequest(request);
    },
    markMapReady: () => {
      pipeline.markMapReady();
      if (!state.isMapReady) {
        state = {
          ...state,
          isMapReady: true,
        };
        mapDebugInfo('map_ready.flush', {
          screen: debugScreen,
          engineKind: debugEngineKind,
          reason: 'mark_map_ready',
        });
        emit();
      }
    },
    flushPostReadyRequests: () => pipeline.flushPostReadyRequests(),
    runPostReadyViewportSync: () => pipeline.runPostReadyViewportSync(),
  };
}
