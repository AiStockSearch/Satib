export type ClusterableListingPin = {
  id: string;
  latitude: number;
  longitude: number;
  priceLabel: string;
  currencySymbol?: string;
  clusterSize?: number;
  priceSummary?: string;
  /** When `clusterSize > 1`, listing ids merged into this cluster (stable for labels / fit-to-bounds). */
  memberIds?: string[];
};

export function clusterListingPinsAdaptive(
  pins: ReadonlyArray<ClusterableListingPin>
): ClusterableListingPin[] {
  if (pins.length <= 1) {
    return [...pins];
  }
  const lats = pins.map((pin) => pin.latitude);
  const lngs = pins.map((pin) => pin.longitude);
  const latSpan = Math.max(1e-9, Math.max(...lats) - Math.min(...lats));
  const lngSpan = Math.max(1e-9, Math.max(...lngs) - Math.min(...lngs));
  const span = Math.max(latSpan, lngSpan);
  const thresholdDeg = Math.min(0.045, Math.max(0.0014, span / 2.4));
  return clusterListingPinsByThreshold(pins, thresholdDeg);
}

export function clusterListingPinsByThreshold(
  pins: ReadonlyArray<ClusterableListingPin>,
  thresholdDeg = 0.0015
): ClusterableListingPin[] {
  if (pins.length === 0) {
    return [];
  }
  const usedIds = new Set<string>();
  const out: ClusterableListingPin[] = [];

  for (const pin of pins) {
    if (usedIds.has(pin.id)) continue;
    const group: ClusterableListingPin[] = [pin];
    usedIds.add(pin.id);
    for (const nextPin of pins) {
      if (usedIds.has(nextPin.id)) continue;
      if (
        Math.abs(pin.latitude - nextPin.latitude) < thresholdDeg &&
        Math.abs(pin.longitude - nextPin.longitude) < thresholdDeg
      ) {
        group.push(nextPin);
        usedIds.add(nextPin.id);
      }
    }
    const latitude = group.reduce((sum, point) => sum + point.latitude, 0) / group.length;
    const longitude = group.reduce((sum, point) => sum + point.longitude, 0) / group.length;
    const combinedId = group.map((point) => point.id).join('-');
    if (group.length === 1) {
      const single = group[0];
      if (single) {
        out.push({ ...single });
      }
      continue;
    }
    const first = group[0];
    const firstPrice = first?.priceLabel?.trim() ?? '';
    const priceSummary = firstPrice.length > 0 ? `от ${firstPrice}` : `от ${group.length}`;
    const priceLabel = `${group.length} × ${firstPrice}`.trim();
    out.push({
      id: combinedId,
      latitude,
      longitude,
      priceLabel,
      currencySymbol: first?.currencySymbol,
      clusterSize: group.length,
      priceSummary,
      memberIds: group.map((point) => point.id),
    });
  }
  return out;
}
