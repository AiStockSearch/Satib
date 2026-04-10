/**
 * True when the selected sort maps to a non-undefined backend `sort` query param.
 * Keep in sync with `useHomeAdsData` (`new` → date_desc, `old` → date_asc).
 */
export function isHomeSubcategoriesSortAppliedToQuery(sortId: string | null | undefined): boolean {
  return sortId === 'new' || sortId === 'old';
}
