/**
 * Shared sort-choice contracts for surfaces listed in
 * `memory-bank/features/satib-feature-sort-unification-2026-04-12/modal-data-map.md`.
 * Labels are prepared in screen Connected (Lingui); this module stays i18n-free.
 */

import type { ReactNode } from 'react';

/** Known consumers of the unified sort UX (extend via union + `isSortSurfaceKind` table). */
export type SortSurfaceKind =
  | 'home-subcategories-feed'
  | 'advertisement-catalog'
  | 'payments-ledger';

/**
 * Minimal sort row (`id` + `label`).
 * @deprecated Для новых контрактов используйте **`SortChoiceOption`**; имя оставлено для постепенной миграции импортов.
 */
export type SortSelectOption = {
  id: string;
  label: string;
};

/** One row in a sort modal / searchable list — ids map to screen-specific mappers (FS-4+). */
export type SortChoiceOption = SortSelectOption & {
  subtitle?: string;
  disabled?: boolean;
  icon?: ReactNode;
  keywords?: string[];
};

/** Bundle a screen registers for lookup/extension (FS-4+ fills behavior). */
export type SortSurfaceIntegration = {
  kind: SortSurfaceKind;
};
