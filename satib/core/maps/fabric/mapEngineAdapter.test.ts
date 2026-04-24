import { createMapEngineAdapter, resolveMapEngineKind } from './createMapEngineAdapter';

function createReactNativeMapMock() {
  return {
    animateToRegion: jest.fn(),
    fitToCoordinates: jest.fn(),
    getCamera: jest.fn().mockResolvedValue({ zoom: 14, heading: 0, pitch: 0 }),
    animateCamera: jest.fn(),
    getMapBoundaries: jest.fn().mockResolvedValue({
      northEast: { latitude: 41.31, longitude: 69.29 },
      southWest: { latitude: 41.29, longitude: 69.25 },
    }),
  } as const;
}

function createYamapMock() {
  return {
    setCenter: jest.fn(),
    fitAllMarkers: jest.fn(),
    getVisibleRegion: jest.fn().mockResolvedValue({
      topLeft: { lat: 41.32, lon: 69.22 },
      bottomRight: { lat: 41.21, lon: 69.31 },
    }),
  };
}

describe('createMapEngineAdapter', () => {
  it('returns yamap provider as default engine resolution', () => {
    expect(resolveMapEngineKind({ requestedSource: 'webview' })).toBe('react-native-yamap-plus');
  });

  it('sets yamap capabilities for yamap engine', () => {
    const adapter = createMapEngineAdapter({ kind: 'react-native-yamap-plus' });
    expect(adapter.kind).toBe('react-native-yamap-plus');
    expect(adapter.capabilities).toEqual({
      supportsNativeCluster: true,
      supportsDragMarker: false,
      supportsFitBounds: true,
    });
  });

  it('sets rnm capabilities for rnm engine', () => {
    const adapter = createMapEngineAdapter({ kind: 'react-native-maps' });
    expect(adapter.capabilities).toEqual({
      supportsNativeCluster: false,
      supportsDragMarker: true,
      supportsFitBounds: true,
    });
  });

  it('runs map operations when react-native-maps ref exists', async () => {
    const map = createReactNativeMapMock();
    const adapter = createMapEngineAdapter({
      kind: 'react-native-maps',
      getReactNativeMap: () => map as never,
    });

    adapter.setCenter({ latitude: 41.3, longitude: 69.24 }, 12);
    adapter.fitBounds(
      {
        northEast: { latitude: 41.31, longitude: 69.29 },
        southWest: { latitude: 41.29, longitude: 69.25 },
      },
      { bottomInset: 16, animated: true }
    );
    adapter.zoomBy(1, { latitude: 41.3, longitude: 69.24 });
    await adapter.getBounds();

    expect(map.animateToRegion).toHaveBeenCalledTimes(1);
    expect(map.fitToCoordinates).toHaveBeenCalledTimes(1);
    expect(map.getCamera).toHaveBeenCalledTimes(1);
    expect(map.animateCamera).toHaveBeenCalledTimes(1);
    expect(map.getMapBoundaries).toHaveBeenCalledTimes(1);
  });

  it('runs map operations when yamap ref exists', async () => {
    const map = createYamapMock();
    const adapter = createMapEngineAdapter({
      kind: 'react-native-yamap-plus',
      getYamapMap: () => map,
    });

    adapter.setCenter({ latitude: 41.3, longitude: 69.24 }, 11);
    adapter.fitBounds({
      northEast: { latitude: 41.5, longitude: 69.5 },
      southWest: { latitude: 41.2, longitude: 69.2 },
    });
    adapter.zoomBy(2, { latitude: 41.3, longitude: 69.24 });
    const bounds = await adapter.getBounds();

    expect(map.setCenter).toHaveBeenCalled();
    expect(map.fitAllMarkers).toHaveBeenCalledTimes(1);
    expect(map.getVisibleRegion).toHaveBeenCalledTimes(1);
    expect(bounds).toEqual({
      northEast: { latitude: 41.32, longitude: 69.31 },
      southWest: { latitude: 41.21, longitude: 69.22 },
    });
  });
});
