import { buildLeafletOsmMapHtml, isValidLeafletMapCoordinate } from './leafletOsmHtml';

describe('buildLeafletOsmMapHtml', () => {
  it('validates coordinate range helper', () => {
    expect(isValidLeafletMapCoordinate(55.75, 37.61)).toBe(true);
    expect(isValidLeafletMapCoordinate(91, 37.61)).toBe(false);
    expect(isValidLeafletMapCoordinate(55.75, -181)).toBe(false);
    expect(isValidLeafletMapCoordinate(NaN, 37.61)).toBe(false);
  });

  it('includes OSM tile layer and setView for read-only map', () => {
    const html = buildLeafletOsmMapHtml({
      latitude: 55.75,
      longitude: 37.61,
      darkMode: false,
      interactive: false,
      zoom: 13,
    });
    expect(html).toContain('tile.openstreetmap.org');
    expect(html).toContain('setView([55.75, 37.61], 13)');
    expect(html).toContain('"dragging":false');
    expect(html).not.toContain('ReactNativeWebView');
  });

  it('throws when latitude is not finite', () => {
    expect(() =>
      buildLeafletOsmMapHtml({
        latitude: NaN,
        longitude: 37.61,
        darkMode: false,
        interactive: false,
      })
    ).toThrow(/latitude/);
  });

  it('throws when zoom is out of range', () => {
    expect(() =>
      buildLeafletOsmMapHtml({
        latitude: 55.75,
        longitude: 37.61,
        darkMode: false,
        interactive: false,
        zoom: 0,
      })
    ).toThrow(/zoom/);
  });

  it('includes pick bridge for interactive map', () => {
    const html = buildLeafletOsmMapHtml({
      latitude: 1,
      longitude: 2,
      darkMode: true,
      interactive: true,
    });
    expect(html).toContain('basemaps.cartocdn.com');
    expect(html).toContain('ReactNativeWebView');
    expect(html).toContain('map.on(\'click\'');
  });
});
