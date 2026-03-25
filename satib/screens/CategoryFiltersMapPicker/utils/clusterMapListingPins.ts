import type { MapPickerListingPin } from '../components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapCanvas.types';

/**
 * Адаптивный порог: чем шире разброс пинов, тем крупнее «ячейка» объединения.
 * Нужен в том числе для Яндекс.Карт: при отдалении нативный радиус кластера (~50 px) слабо склеивает
 * точки в километрах, поэтому дублируем склейку в JS.
 */
export function clusterMapListingPinsAdaptive(pins: ReadonlyArray<MapPickerListingPin>): MapPickerListingPin[] {
  if (pins.length <= 1) {
    return [...pins];
  }
  const lats = pins.map((p) => p.latitude);
  const lngs = pins.map((p) => p.longitude);
  const latSpan = Math.max(1e-9, Math.max(...lats) - Math.min(...lats));
  const lngSpan = Math.max(1e-9, Math.max(...lngs) - Math.min(...lngs));
  const span = Math.max(latSpan, lngSpan);
  const thresholdDeg = Math.min(0.045, Math.max(0.0014, span / 2.4));
  return clusterMapListingPinsForRnm(pins, thresholdDeg);
}

/** Грубая кластеризация для react-native-maps: сливаем маркеры в пределах thresholdDeg по lat/lng. */
export function clusterMapListingPinsForRnm(
  pins: ReadonlyArray<MapPickerListingPin>,
  thresholdDeg = 0.0015
): MapPickerListingPin[] {
  if (pins.length === 0) {
    return [];
  }
  const used = new Set<string>();
  const out: MapPickerListingPin[] = [];

  for (const p of pins) {
    if (used.has(p.id)) continue;
    const group: MapPickerListingPin[] = [p];
    used.add(p.id);
    for (const q of pins) {
      if (used.has(q.id)) continue;
      if (
        Math.abs(p.latitude - q.latitude) < thresholdDeg &&
        Math.abs(p.longitude - q.longitude) < thresholdDeg
      ) {
        group.push(q);
        used.add(q.id);
      }
    }
    const lat = group.reduce((s, x) => s + x.latitude, 0) / group.length;
    const lng = group.reduce((s, x) => s + x.longitude, 0) / group.length;
    const combinedId = group.map((g) => g.id).join('-');
    if (group.length === 1) {
      const only = group[0];
      if (only) {
        out.push({ ...only });
      }
      continue;
    }
    const first = group[0];
    const firstPrice = first?.priceLabel?.trim() ?? '';
    const priceSummary = firstPrice.length > 0 ? `от ${firstPrice}` : `от ${group.length}`;
    const priceLabel = `${group.length} × ${firstPrice}`.trim();
    out.push({
      id: combinedId,
      latitude: lat,
      longitude: lng,
      priceLabel,
      currencySymbol: first?.currencySymbol,
      clusterSize: group.length,
      priceSummary,
    });
  }
  return out;
}
