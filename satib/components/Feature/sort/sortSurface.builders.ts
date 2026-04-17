/**
 * Pure sort-option builders for surfaces in `modal-data-map.md`.
 * Callers pass translated labels (Lingui in Connected); no i18n here.
 */

import type { SortChoiceOption, SortSurfaceKind } from './sortChoice.types';

/** Canonical ids — must stay aligned with `HomeSubcategories` / `mapHomeSubcategoriesSortIdToPublicSort`. */
export const HOME_SUBCATEGORIES_FEED_SORT_ID = {
  DATE_DESC: 'date_desc',
  DATE_ASC: 'date_asc',
  PRICE_ASC: 'price_asc',
  PRICE_DESC: 'price_desc',
  POPULAR: 'popular',
} as const;

/** Canonical ids — aligned with `useAdvertisementSortLabels` / sorting handler. */
export const ADVERTISEMENT_CATALOG_SORT_ID = {
  NEW: 'new',
  OLD: 'old',
  WITH_PHOTO: 'with-photo',
  RESET: 'reset',
} as const;

/** Canonical ids — aligned with `Payments.connected` sort state. */
export const PAYMENTS_LEDGER_SORT_ID = {
  NEW: 'new',
  OLD: 'old',
  AMOUNT_HIGH: 'amount-high',
  AMOUNT_LOW: 'amount-low',
} as const;

export type HomeSubcategoriesFeedSortOptionLabels = {
  dateDesc: string;
  dateAsc: string;
  priceAsc: string;
  priceDesc: string;
  popular: string;
};

export type AdvertisementCatalogSortOptionLabels = {
  newLabel: string;
  oldLabel: string;
  withPhoto: string;
  resetAll: string;
};

export type PaymentsLedgerSortOptionLabels = {
  newLabel: string;
  oldLabel: string;
  amountHigh: string;
  amountLow: string;
};

/**
 * Suggested `optionTestIDPrefix` for `SearchableListModal` / `SortingModal` per surface (Maestro/RNTL).
 * Final prefix is still passed by the screen; this is the single source of recommended strings.
 */
export const SORT_SURFACE_OPTION_TEST_ID_PREFIX: Record<SortSurfaceKind, string> = {
  'home-subcategories-feed': 'home-subcategories-sort-option',
  'advertisement-catalog': 'advertisement-catalog-sort-option',
  'payments-ledger': 'payments-ledger-sort-option',
};

export function buildHomeSubcategoriesSortChoiceOptions(
  labels: HomeSubcategoriesFeedSortOptionLabels
): SortChoiceOption[] {
  return [
    { id: HOME_SUBCATEGORIES_FEED_SORT_ID.DATE_DESC, label: labels.dateDesc },
    { id: HOME_SUBCATEGORIES_FEED_SORT_ID.DATE_ASC, label: labels.dateAsc },
    { id: HOME_SUBCATEGORIES_FEED_SORT_ID.PRICE_ASC, label: labels.priceAsc },
    { id: HOME_SUBCATEGORIES_FEED_SORT_ID.PRICE_DESC, label: labels.priceDesc },
    { id: HOME_SUBCATEGORIES_FEED_SORT_ID.POPULAR, label: labels.popular },
  ];
}

export function buildAdvertisementCatalogSortChoiceOptions(
  labels: AdvertisementCatalogSortOptionLabels
): SortChoiceOption[] {
  return [
    { id: ADVERTISEMENT_CATALOG_SORT_ID.NEW, label: labels.newLabel },
    { id: ADVERTISEMENT_CATALOG_SORT_ID.OLD, label: labels.oldLabel },
    { id: ADVERTISEMENT_CATALOG_SORT_ID.WITH_PHOTO, label: labels.withPhoto },
    { id: ADVERTISEMENT_CATALOG_SORT_ID.RESET, label: labels.resetAll },
  ];
}

export function buildPaymentsLedgerSortChoiceOptions(
  labels: PaymentsLedgerSortOptionLabels
): SortChoiceOption[] {
  return [
    { id: PAYMENTS_LEDGER_SORT_ID.NEW, label: labels.newLabel },
    { id: PAYMENTS_LEDGER_SORT_ID.OLD, label: labels.oldLabel },
    { id: PAYMENTS_LEDGER_SORT_ID.AMOUNT_HIGH, label: labels.amountHigh },
    { id: PAYMENTS_LEDGER_SORT_ID.AMOUNT_LOW, label: labels.amountLow },
  ];
}
