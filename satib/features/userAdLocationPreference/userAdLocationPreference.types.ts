/**
 * Локальный выбор места для фильтра ленты объявлений.
 *
 * ML-0 (2026-04-12): иерархия стран/регионов/городов в OpenAPI ads-service на стейдже не зафиксирована в репозитории;
 * v1 использует статический каталог + строку `location` в `GET /search/ads` (см. `mergeSearchAdsFilterParamsWithUserLocationPreference`).
 * При появлении стабильных `cityId`/`regionCode` в API — расширить тип и сериализацию query без смены ключа хранилища (через `schemaVersion`).
 */
export const USER_LOCATION_PREFERENCE_SCHEMA_V1 = 1 as const;

export type UserLocationPreferenceV1 = {
  schemaVersion: typeof USER_LOCATION_PREFERENCE_SCHEMA_V1;
  /** `normalizeSatibApiMarket` на момент сохранения. */
  marketAtSave: string;
  countryId: string;
  countryLabel: string;
  regionId: string;
  regionLabel: string;
  cityId: string;
  cityLabel: string;
};
