import type { I18n } from '@lingui/core';

/**
 * Dependency tuple for `useMemo` / `useCallback` that call `i18n._(…)` or builders taking `i18n`.
 *
 * Lingui’s singleton keeps the same `i18n` reference on `activate()`; React will not invalidate
 * memos that list only `[i18n]`. Include `i18n.locale` so catalog switches re-run the memo.
 *
 * @example
 * useMemo(() => buildVm(i18n), linguiMemoDeps(i18n))
 */
export function linguiMemoDeps(i18n: I18n): [I18n, string] {
  return [i18n, i18n.locale];
}
