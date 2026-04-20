/**
 * Собирает одну строку `addressLabel` для поиска и API из структурированных полей.
 * Порядок: улица + дом/квартира → район → город → регион → индекс.
 */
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

  const street = t(loc.street);
  const house = t(loc.houseNumber);
  const apt = t(loc.apartment);
  const housePart = [house && `д. ${house}`, apt && `кв. ${apt}`].filter(Boolean).join(', ');
  const line1 = [street, housePart].filter(Boolean).join(', ');

  const tail = [
    t(loc.districtName),
    t(loc.cityName),
    t(loc.regionName),
    t(loc.postalCode),
  ].filter(Boolean);

  return [line1, ...tail].filter(Boolean).join(', ');
}
