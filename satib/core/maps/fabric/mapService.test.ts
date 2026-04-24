import { createMapService } from './mapService';
import { mapDebugInfo } from './mapDebugLogger';

jest.mock('./mapDebugLogger', () => ({
  mapDebugInfo: jest.fn(),
}));

describe('mapService', () => {
  it('updates pin state via pin-controller events', () => {
    const service = createMapService({
      initialPins: [
        { id: 'a', latitude: 41.3, longitude: 69.2, priceLabel: '1' },
        { id: 'b', latitude: 41.4, longitude: 69.3, priceLabel: '2' },
      ],
    });

    service.dispatchPinEvent({ type: 'SELECT_PIN', pinId: 'b' });

    expect(service.getState().selectedPinId).toBe('b');
    expect(service.getState().focusedPinId).toBe('b');
  });

  it('resolves initial region using location-kit priority', () => {
    const service = createMapService();
    service.bootstrapMyPinInitialCoordinate({ locationCacheEntry: { lat: 40.1, lng: 71.2 } });

    const region = service.setInitialRegionFromLocationKit({
      routeCoordinate: null,
      cachedLocation: { lat: 40.2, lng: 71.3 },
      fallbackCenter: { lat: 39, lng: 70 },
    });

    expect(region.latitude).toBe(40.2);
    expect(region.longitude).toBe(71.3);
    expect(service.getState().initialRegion?.latitude).toBe(40.2);
  });

  it('bootstraps my-pin from location-kit cache by seed coordinate', () => {
    const service = createMapService({
      readLocationCache: () => ({ lat: 41.312, lng: 69.241 }),
    });

    const resolved = service.bootstrapMyPinInitialCoordinate({
      seedCoordinate: { lat: 41.31, lng: 69.24 },
      fallback: { lat: 40, lng: 60 },
    });

    expect(resolved).toEqual({ lat: 41.312, lng: 69.241 });
    expect(service.getState().myPinInitialCoordinate).toEqual({ lat: 41.312, lng: 69.241 });
  });

  it('falls back when location-kit cache misses', () => {
    const service = createMapService({
      readLocationCache: () => null,
    });

    const resolved = service.bootstrapMyPinInitialCoordinate({
      seedCoordinate: { lat: 41.31, lng: 69.24 },
      fallback: { lat: 39, lng: 70 },
    });

    expect(resolved).toEqual({ lat: 39, lng: 70 });
  });

  it('dispatches marker card events', () => {
    const service = createMapService();
    service.patchMarkerCardStack(() => ({
      markerId: 'pin-1',
      items: [
        {
          id: 'a',
          mediaUrls: [],
          priceLabel: '1',
          title: 'T',
          metaLine: '',
          locationLine: '',
          isFavorite: false,
        },
      ],
      activeIndex: 0,
      isVisible: true,
    }));
    service.dispatchMarkerCardEvent({ type: 'CARD_INDEX_CHANGED', index: 0 });
    expect(service.getState().markerCardStack.activeIndex).toBe(0);
    service.dispatchMarkerCardEvent({ type: 'MAP_PRESSED' });
    expect(service.getState().markerCardStack.isVisible).toBe(false);
  });

  it('selects pin when marker exists', () => {
    const service = createMapService({
      initialPins: [
        { id: 'pin-a', latitude: 41.3, longitude: 69.2, priceLabel: '1' },
      ],
    });

    const result = service.handleMarkerInteraction({
      pinId: 'pin-a',
      fallbackCenter: { lat: 41.3, lng: 69.2 },
    });

    expect(result).toEqual({ mode: 'marker' });
    expect(service.getState().selectedPinId).toBe('pin-a');
    expect(service.getState().focusedPinId).toBe('pin-a');
  });

  it('falls back to initial region when marker is missing', () => {
    const service = createMapService();
    service.bootstrapMyPinInitialCoordinate({ fallback: { lat: 40.1, lng: 71.2 } });

    const result = service.handleMarkerInteraction({
      pinId: 'missing-pin',
      routeCoordinate: null,
      cachedLocation: null,
      fallbackCenter: { lat: 39, lng: 70 },
    });

    expect(result.mode).toBe('fallback');
    if (result.mode === 'fallback') {
      expect(result.region.latitude).toBe(40.1);
      expect(result.region.longitude).toBe(71.2);
    }
    expect(service.getState().initialRegion?.latitude).toBe(40.1);
    expect(mapDebugInfo).toHaveBeenCalledWith(
      'marker_fallback_to_initial',
      expect.objectContaining({
        reason: 'missing_marker',
      }),
    );
  });

  it('marks map ready and flushes queued requests', () => {
    const requestRun = jest.fn();
    const syncRun = jest.fn();
    const service = createMapService({ onRunPostReadyViewportSync: syncRun });

    service.enqueuePostReadyRequest({ id: 'req', run: requestRun });
    expect(service.flushPostReadyRequests()).toBe(0);

    service.markMapReady();
    expect(service.getState().isMapReady).toBe(true);
    expect(service.flushPostReadyRequests()).toBe(1);
    expect(requestRun).toHaveBeenCalledTimes(1);

    service.runPostReadyViewportSync();
    service.runPostReadyViewportSync();
    expect(syncRun).toHaveBeenCalledTimes(1);
  });
});
