import {
  ADVERTISEMENT_CATALOG_SORT_ID,
  HOME_SUBCATEGORIES_FEED_SORT_ID,
  PAYMENTS_LEDGER_SORT_ID,
  SORT_SURFACE_OPTION_TEST_ID_PREFIX,
  buildAdvertisementCatalogSortChoiceOptions,
  buildHomeSubcategoriesSortChoiceOptions,
  buildPaymentsLedgerSortChoiceOptions,
} from './sortSurface.builders';

describe('sortSurface.builders', () => {
  it('SORT_SURFACE_OPTION_TEST_ID_PREFIX covers every SortSurfaceKind', () => {
    expect(SORT_SURFACE_OPTION_TEST_ID_PREFIX['home-subcategories-feed']).toBe('home-subcategories-sort-option');
    expect(SORT_SURFACE_OPTION_TEST_ID_PREFIX['advertisement-catalog']).toBe('advertisement-catalog-sort-option');
    expect(SORT_SURFACE_OPTION_TEST_ID_PREFIX['payments-ledger']).toBe('payments-ledger-sort-option');
  });

  it('buildHomeSubcategoriesSortChoiceOptions preserves ids and order', () => {
    const opts = buildHomeSubcategoriesSortChoiceOptions({
      dateDesc: 'A',
      dateAsc: 'B',
      priceAsc: 'C',
      priceDesc: 'D',
      popular: 'E',
      reset: 'F',
    });
    expect(opts.map((o) => o.id)).toEqual([
      HOME_SUBCATEGORIES_FEED_SORT_ID.DATE_DESC,
      HOME_SUBCATEGORIES_FEED_SORT_ID.DATE_ASC,
      HOME_SUBCATEGORIES_FEED_SORT_ID.PRICE_ASC,
      HOME_SUBCATEGORIES_FEED_SORT_ID.PRICE_DESC,
      HOME_SUBCATEGORIES_FEED_SORT_ID.POPULAR,
      HOME_SUBCATEGORIES_FEED_SORT_ID.RESET,
    ]);
    expect(opts.map((o) => o.label)).toEqual(['A', 'B', 'C', 'D', 'E', 'F']);
  });

  it('buildAdvertisementCatalogSortChoiceOptions preserves ids and order', () => {
    const opts = buildAdvertisementCatalogSortChoiceOptions({
      newLabel: 'n',
      oldLabel: 'o',
      withPhoto: 'p',
      resetAll: 'r',
    });
    expect(opts.map((o) => o.id)).toEqual([
      ADVERTISEMENT_CATALOG_SORT_ID.NEW,
      ADVERTISEMENT_CATALOG_SORT_ID.OLD,
      ADVERTISEMENT_CATALOG_SORT_ID.WITH_PHOTO,
      ADVERTISEMENT_CATALOG_SORT_ID.RESET,
    ]);
  });

  it('buildPaymentsLedgerSortChoiceOptions preserves ids and order', () => {
    const opts = buildPaymentsLedgerSortChoiceOptions({
      newLabel: 'n',
      oldLabel: 'o',
      amountHigh: 'h',
      amountLow: 'l',
    });
    expect(opts.map((o) => o.id)).toEqual([
      PAYMENTS_LEDGER_SORT_ID.NEW,
      PAYMENTS_LEDGER_SORT_ID.OLD,
      PAYMENTS_LEDGER_SORT_ID.AMOUNT_HIGH,
      PAYMENTS_LEDGER_SORT_ID.AMOUNT_LOW,
    ]);
  });
});
