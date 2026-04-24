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
        return { mode: 'marker' };
      }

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
        emit();
      }
    },
    flushPostReadyRequests: () => pipeline.flushPostReadyRequests(),
    runPostReadyViewportSync: () => pipeline.runPostReadyViewportSync(),
  };
}
