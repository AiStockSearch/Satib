import { mapHomeSubcategoriesSortIdToPublicSort } from './mapHomeSubcategoriesSortIdToPublicSort';

/**
 * `true`, если выбранная сортировка должна уйти в backend как непустой query-параметр `sort`.
 * Канон — `mapHomeSubcategoriesSortIdToPublicSort` (должен совпадать с `useHomeAdsData`).
 *
 * @example
 * isHomeSubcategoriesSortAppliedToQuery('date_desc') // true
 * isHomeSubcategoriesSortAppliedToQuery(null) // false
 */
export function isHomeSubcategoriesSortAppliedToQuery(sortId: string | null | undefined): boolean {
  return mapHomeSubcategoriesSortIdToPublicSort(sortId) != null;
}
