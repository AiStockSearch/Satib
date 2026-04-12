import type { SearchAdsFilterParams } from '@/api/ads';

import type { UserLocationPreferenceV1 } from './userAdLocationPreference.types';

/**
 * Пробрасывает выбранный город в параметр `location` публичных лент (Option 2 / R&D).
 * Приоритет: явный выбор из меню перекрывает `location` из сохранённого поиска по категории.
 */
export function mergeSearchAdsFilterParamsWithUserLocationPreference(
  base: SearchAdsFilterParams,
  pref: UserLocationPreferenceV1 | null
): SearchAdsFilterParams {
  if (!pref) return base;
  const city = pref.cityLabel.trim();
  if (!city) return base;
  return { ...base, location: city };
}
