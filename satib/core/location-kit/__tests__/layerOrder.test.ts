import { REVERSE_GEOCODE_LAYER_ORDER } from '../resolve/pipeline/layers';

describe('reverse geocode layer order', () => {
  it('keeps expected provider/fallback sequence snapshot', () => {
    expect(REVERSE_GEOCODE_LAYER_ORDER).toMatchInlineSnapshot(`
      [
        "history",
        "backend",
        "osm",
        "expo",
        "local_heuristic",
        "fallback",
      ]
    `);
  });
});
