import {
  buildDisplayMarkers,
  groupByBaseCoordinates,
  type RawMarkerPoint,
} from '../detailsMapMarkerJitter';

describe('detailsMapMarkerJitter', () => {
  describe('groupByBaseCoordinates', () => {
    it('groups points that round to the same 6-decimal coordinates', () => {
      const a: RawMarkerPoint = {
        id: 'a',
        baseLat: 55.7558,
        baseLng: 37.6173,
      };
      const b: RawMarkerPoint = {
        id: 'b',
        baseLat: 55.7558000004,
        baseLng: 37.6173000004,
      };
      const c: RawMarkerPoint = {
        id: 'c',
        baseLat: 40.0,
        baseLng: 40.0,
      };
      const groups = groupByBaseCoordinates([c, a, b]);
      expect(groups).toHaveLength(2);
      const stacked = groups.find((g) => g.points.length === 2);
      expect(stacked?.points.map((p) => p.id).sort()).toEqual(['a', 'b']);
    });

    it('sorts points inside each group by id ascending', () => {
      const points: RawMarkerPoint[] = [
        { id: 'z', baseLat: 1, baseLng: 2 },
        { id: 'a', baseLat: 1, baseLng: 2 },
        { id: 'm', baseLat: 1, baseLng: 2 },
      ];
      const groups = groupByBaseCoordinates(points);
      expect(groups[0].points.map((p) => p.id)).toEqual(['a', 'm', 'z']);
    });
  });

  describe('buildDisplayMarkers', () => {
    it('keeps the selected marker at base coordinates', () => {
      const points: RawMarkerPoint[] = [
        { id: 'a', baseLat: 10, baseLng: 20 },
        { id: 'b', baseLat: 10, baseLng: 20 },
      ];
      const out = buildDisplayMarkers(points, 'b');
      const sel = out.find((p) => p.id === 'b');
      expect(sel?.displayLat).toBe(10);
      expect(sel?.displayLng).toBe(20);
    });

    it('does not jitter when the group has a single marker', () => {
      const points: RawMarkerPoint[] = [{ id: 'solo', baseLat: 5, baseLng: 6 }];
      const out = buildDisplayMarkers(points, 'solo');
      expect(out[0].displayLat).toBe(5);
      expect(out[0].displayLng).toBe(6);
    });

    it('returns identical output on repeated calls', () => {
      const points: RawMarkerPoint[] = [
        { id: 'a', baseLat: 1, baseLng: 2 },
        { id: 'b', baseLat: 1, baseLng: 2 },
        { id: 'c', baseLat: 1, baseLng: 2 },
      ];
      const first = buildDisplayMarkers(points, 'b');
      const second = buildDisplayMarkers(points, 'b');
      expect(second).toEqual(first);
    });
  });
});
