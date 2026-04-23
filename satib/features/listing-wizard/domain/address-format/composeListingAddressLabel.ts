/**
 * Одна строка `addressLabel` для поиска и UI: индекс (если есть) → регион → город → район → улица → дом, с дедупом по нормализованному токену.
 * Квартира — в конце (`кв. N`), без префикса «д.» у номера дома (как в модалке адреса).
 */

function normalizeAddressToken(value: string | undefined): string {
  return String(value ?? '')
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Упорядоченные уникальные сегменты для отображения и `buildUnifiedAddressLabel` (fallback при ≤1 сегменте — снаружи).
 */
export function buildOrderedDedupedAddressParts(loc: {
  street?: string;
  houseNumber?: string;
  districtName?: string;
  cityName?: string;
  regionName?: string;
  postalCode?: string;
}): string[] {
  const t = (s?: string) => String(s ?? '').trim();
  const postal = t(loc.postalCode);
  const region = t(loc.regionName);
  const city = t(loc.cityName);
  const district = t(loc.districtName);
  const street = t(loc.street);
  const house = t(loc.houseNumber);

  const ordered = postal
    ? [postal, region, city, district, street, house]
    : [region, city, district, street, house];

  const filtered = ordered.filter(Boolean);
  const dedup: string[] = [];
  const seen = new Set<string>();
  for (const part of filtered) {
    const key = normalizeAddressToken(part);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    dedup.push(part);
  }
  return dedup;
}

export function composeListingAddressLabel(loc: {
  street?: string;
  houseNumber?: string;
  apartment?: string;
  districtName?: string;
  cityName?: string;
  regionName?: string;
  postalCode?: string;
}): string {
  const t = (s?: string) => String(s ?? '').trim();
  const apt = t(loc.apartment);
  const main = buildOrderedDedupedAddressParts(loc).join(', ');
  if (apt) {
    return main ? `${main}, кв. ${apt}` : `кв. ${apt}`;
  }
  return main;
}
