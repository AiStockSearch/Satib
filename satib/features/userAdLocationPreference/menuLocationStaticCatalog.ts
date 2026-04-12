/* eslint-disable lingui/no-unlocalized-strings -- статический мост Option 2 до API-справочника; UI-строки RU для доменных названий регионов */
import type { SearchItem } from '@/components/Modal/SearchableListModal';

type CountryRow = { id: string; label: string; apiMarkets: string[] };
type RegionRow = { id: string; countryId: string; label: string };
type CityRow = { id: string; regionId: string; label: string };

/** Минимальный справочник для UX до API-иерархии (Option 2). */
const COUNTRIES: CountryRow[] = [
  { id: 'country-uz', label: 'Узбекистан', apiMarkets: ['uz'] },
  { id: 'country-kz', label: 'Казахстан', apiMarkets: ['kz'] },
];

const REGIONS: RegionRow[] = [
  { id: 'reg-uz-tas', countryId: 'country-uz', label: 'Ташкентская область' },
  { id: 'reg-uz-sam', countryId: 'country-uz', label: 'Самаркандская область' },
  { id: 'reg-kz-alm', countryId: 'country-kz', label: 'Алматинская область' },
  { id: 'reg-kz-ast', countryId: 'country-kz', label: 'Астана' },
];

const CITIES: CityRow[] = [
  { id: 'city-uz-tas', regionId: 'reg-uz-tas', label: 'Ташкент' },
  { id: 'city-uz-chi', regionId: 'reg-uz-tas', label: 'Чирчик' },
  { id: 'city-uz-sam', regionId: 'reg-uz-sam', label: 'Самарканд' },
  { id: 'city-uz-kat', regionId: 'reg-uz-sam', label: 'Каттакурган' },
  { id: 'city-kz-alm', regionId: 'reg-kz-alm', label: 'Алматы' },
  { id: 'city-kz-esi', regionId: 'reg-kz-alm', label: 'Есик' },
  { id: 'city-kz-ast', regionId: 'reg-kz-ast', label: 'Астана' },
];

function toSearchItem(row: { id: string; label: string }): SearchItem {
  return {
    id: row.id,
    label: row.label,
    keywords: [row.label, row.id],
  };
}

export function listCountrySearchItemsForApiMarket(apiMarket: string): SearchItem[] {
  const m = apiMarket.trim().toLowerCase();
  return COUNTRIES.filter((c) => c.apiMarkets.includes(m)).map(toSearchItem);
}

export function listRegionSearchItemsForCountry(countryId: string): SearchItem[] {
  return REGIONS.filter((r) => r.countryId === countryId).map(toSearchItem);
}

export function listCitySearchItemsForRegion(regionId: string): SearchItem[] {
  return CITIES.filter((c) => c.regionId === regionId).map(toSearchItem);
}

export function resolveMenuLocationLabels(input: {
  countryId: string;
  regionId: string;
  cityId: string;
}): { countryLabel: string; regionLabel: string; cityLabel: string } | null {
  const country = COUNTRIES.find((c) => c.id === input.countryId);
  const region = REGIONS.find((r) => r.id === input.regionId);
  const city = CITIES.find((c) => c.id === input.cityId);
  if (!country || !region || !city) return null;
  if (region.countryId !== country.id || city.regionId !== region.id) return null;
  return { countryLabel: country.label, regionLabel: region.label, cityLabel: city.label };
}
