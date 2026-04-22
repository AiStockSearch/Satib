export type RawMarkerPoint = { id: string; baseLat: number; baseLng: number };

export type DisplayMarkerPoint = RawMarkerPoint & {
  displayLat: number;
  displayLng: number;
};

/** ~13 m at equator; small deterministic ring for stacked markers */
const JITTER_RADIUS = 0.00012;

function coordKey(lat: number, lng: number): string {
  return `${Number(lat.toFixed(6))},${Number(lng.toFixed(6))}`;
}

export function groupByBaseCoordinates(
  points: readonly RawMarkerPoint[],
): { key: string; points: RawMarkerPoint[] }[] {
  const map = new Map<string, RawMarkerPoint[]>();
  for (const p of points) {
    const k = coordKey(p.baseLat, p.baseLng);
    let arr = map.get(k);
    if (!arr) {
      arr = [];
      map.set(k, arr);
    }
    arr.push(p);
  }
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, pts]) => ({
      key,
      points: [...pts].sort((x, y) => x.id.localeCompare(y.id)),
    }));
}

export function buildDisplayMarkers(
  points: readonly RawMarkerPoint[],
  selectedId: string,
): DisplayMarkerPoint[] {
  const groups = groupByBaseCoordinates(points);
  const keyToPoints = new Map(groups.map((g) => [g.key, g.points] as const));

  return points.map((p) => {
    const k = coordKey(p.baseLat, p.baseLng);
    const group = keyToPoints.get(k);
    if (!group || group.length === 1) {
      return { ...p, displayLat: p.baseLat, displayLng: p.baseLng };
    }

    if (p.id === selectedId) {
      return { ...p, displayLat: p.baseLat, displayLng: p.baseLng };
    }

    const selectedInGroup = group.some((x) => x.id === selectedId);
    const jitterTargets = selectedInGroup
      ? group.filter((x) => x.id !== selectedId)
      : [...group];
    const sortedJitter = [...jitterTargets].sort((a, b) =>
      a.id.localeCompare(b.id),
    );
    const n = sortedJitter.length;
    const idx = sortedJitter.findIndex((x) => x.id === p.id);
    if (n === 0 || idx < 0) {
      return { ...p, displayLat: p.baseLat, displayLng: p.baseLng };
    }

    const angle = (2 * Math.PI * idx) / n;
    return {
      ...p,
      displayLat: p.baseLat + JITTER_RADIUS * Math.cos(angle),
      displayLng: p.baseLng + JITTER_RADIUS * Math.sin(angle),
    };
  });
}
