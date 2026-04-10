/**
 * `true`, если выбранная сортировка должна уйти в backend как непустой query-параметр `sort`.
 * Синхронизировать с `useHomeAdsData`: `new` → date_desc, `old` → date_asc; `null`/reset — без сортировки.
 *
 * @example
 * isHomeSubcategoriesSortAppliedToQuery('new') // true
 * isHomeSubcategoriesSortAppliedToQuery(null) // false
 */
export function isHomeSubcategoriesSortAppliedToQuery(sortId: string | null | undefined): boolean {
  return sortId === 'new' || sortId === 'old';
}
