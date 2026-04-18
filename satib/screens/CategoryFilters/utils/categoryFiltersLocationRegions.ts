export type LocationOption = { id: string; label: string };

/** Slug региона для query `region` в `/ads/search` (ключи `ADS_SEARCH_REGION_SLUG_TO_DTO` для UZ). */
export type LocationDistrictOption = LocationOption & { regionSlug: string };

export const LOCATION_COUNTRY_OPTIONS: LocationOption[] = [
  { id: 'ru', label: 'Россия' },
  { id: 'kz', label: 'Казахстан' },
  { id: 'uz', label: 'Узбекистан' },
  { id: 'tj', label: 'Таджикистан' },
];

export const LOCATION_DISTRICT_OPTIONS_BY_COUNTRY: Record<string, LocationDistrictOption[]> = {
  ru: [
    { id: 'ru-moscow', label: 'Москва', regionSlug: 'moscow' },
    { id: 'ru-spb', label: 'Санкт-Петербург', regionSlug: 'saint_petersburg' },
    { id: 'ru-ekb', label: 'Екатеринбург', regionSlug: 'yekaterinburg' },
  ],
  kz: [
    { id: 'kz-almaty', label: 'Алматы', regionSlug: 'almaty' },
    { id: 'kz-astana', label: 'Астана', regionSlug: 'astana' },
    { id: 'kz-shymkent', label: 'Шымкент', regionSlug: 'shymkent' },
  ],
  uz: [
    { id: 'uz-tash-mirabad', label: 'Ташкент, Мирабадский р-н', regionSlug: 'tashkent' },
    { id: 'uz-tash-yunusabad', label: 'Ташкент, Юнусабадский р-н', regionSlug: 'tashkent' },
    { id: 'uz-tashkent', label: 'Ташкент', regionSlug: 'tashkent' },
    { id: 'uz-tashkent-region', label: 'Ташкентская область', regionSlug: 'tashkent_region' },
    { id: 'uz-samarkand', label: 'Самарканд', regionSlug: 'samarkand' },
    { id: 'uz-bukhara', label: 'Бухара', regionSlug: 'bukhara' },
    { id: 'uz-namangan', label: 'Наманган', regionSlug: 'namangan' },
    { id: 'uz-fergana', label: 'Фергана', regionSlug: 'fergana' },
    { id: 'uz-andijan', label: 'Андижан', regionSlug: 'andijan' },
    { id: 'uz-urgench', label: 'Ургенч', regionSlug: 'urgench' },
    { id: 'uz-nukus', label: 'Нукус', regionSlug: 'nukus' },
    { id: 'uz-khorezm', label: 'Хорезм', regionSlug: 'khorezm' },
    { id: 'uz-karakalpakstan', label: 'Каракалпакстан', regionSlug: 'karakalpakstan' },
    { id: 'uz-jizzakh', label: 'Джизак', regionSlug: 'jizzakh' },
    { id: 'uz-syrdarya', label: 'Сырдарья', regionSlug: 'syrdarya' },
    { id: 'uz-surxondaryo', label: 'Сурхандарья', regionSlug: 'surxondaryo' },
    { id: 'uz-qashqadaryo', label: 'Кашкадарья', regionSlug: 'qashqadaryo' },
    { id: 'uz-navoiy', label: 'Навои', regionSlug: 'navoiy' },
  ],
  tj: [
    { id: 'tj-dushanbe', label: 'Душанбе', regionSlug: 'dushanbe' },
    { id: 'tj-khujand', label: 'Худжанд', regionSlug: 'khujand' },
    { id: 'tj-kulob', label: 'Куляб', regionSlug: 'kulob' },
  ],
};

export function getLocationDistrictOptions(countryId: string): LocationDistrictOption[] {
  return LOCATION_DISTRICT_OPTIONS_BY_COUNTRY[countryId] ?? [];
}

export function resolveRegionSlug(
  countryId: string,
  districtId: string,
  districtRows?: LocationDistrictOption[]
): string | undefined {
  if (!countryId || !districtId) return undefined;
  const rows = districtRows?.length ? districtRows : getLocationDistrictOptions(countryId);
  const row = rows.find((d) => d.id === districtId);
  return row?.regionSlug;
}

/** Пытается сопоставить сохранённую строку `location` с известным районом. */
export function inferLocationIdsFromLabel(locationLabel: string): {
  countryId: string;
  districtId: string;
} {
  const trimmed = locationLabel.trim();
  if (!trimmed) return { countryId: '', districtId: '' };

  for (const country of LOCATION_COUNTRY_OPTIONS) {
    const districts = getLocationDistrictOptions(country.id);
    for (const d of districts) {
      if (d.label === trimmed) return { countryId: country.id, districtId: d.id };
    }
  }

  return { countryId: '', districtId: '' };
}

export function formatStructuredLocationLabel(
  countryId: string,
  districtId: string,
  districtRows?: LocationDistrictOption[]
): string {
  const country = LOCATION_COUNTRY_OPTIONS.find((c) => c.id === countryId);
  const rows = districtRows?.length ? districtRows : getLocationDistrictOptions(countryId);
  const district = rows.find((d) => d.id === districtId);
  if (!country || !district) return '';
  return `${country.label}, ${district.label}`;
}

export function inferRegionSlugFromLocationLabel(locationLabel: string): string | undefined {
  const { countryId, districtId } = inferLocationIdsFromLabel(locationLabel);
  return resolveRegionSlug(countryId, districtId);
}

/**
 * Первая часть строки «Страна, …» как подпись страны (если совпадает с известной страной).
 */
export function inferCountryLabelFromCompoundLocationLine(locationLine: string): string | undefined {
  const head = (locationLine ?? '').split(',')[0]?.trim() ?? '';
  if (!head) return undefined;
  return LOCATION_COUNTRY_OPTIONS.find((c) => c.label === head)?.label;
}

/**
 * Для строки «Район»: убрать префикс страны («Узбекистан, Андижан» → «Андижан»).
 */
export function stripCountryPrefixFromDistrictLine(countryId: string, line: string): string {
  const raw = (line ?? '').trim();
  if (!raw) return '';
  const countryName =
    LOCATION_COUNTRY_OPTIONS.find((c) => c.id === countryId)?.label?.trim() ||
    inferCountryLabelFromCompoundLocationLine(raw) ||
    '';
  if (countryName) {
    const prefix = `${countryName},`;
    if (raw.toLowerCase().startsWith(prefix.toLowerCase())) {
      return raw.slice(prefix.length).trim();
    }
  }
  const parts = raw.split(',').map((s) => s.trim()).filter(Boolean);
  if (parts.length >= 2 && countryName && parts[0]!.toLowerCase() === countryName.toLowerCase()) {
    return parts.slice(1).join(', ');
  }
  return raw;
}
