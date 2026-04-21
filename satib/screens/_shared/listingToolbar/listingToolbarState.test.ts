import { resolveListingToolbarState } from './listingToolbarState';

describe('resolveListingToolbarState', () => {
  it.each([
    {
      title: 'sort active when selected sort exists and differs from reset',
      input: {
        selectedSortId: 'price_desc',
        resetSortId: 'reset',
        appliedFiltersCount: 0,
      },
      expected: {
        sortActive: true,
        filtersActive: false,
        filtersBadgeVisible: false,
      },
    },
    {
      title: 'sort inactive when selected sort matches reset id',
      input: {
        selectedSortId: 'reset',
        resetSortId: 'reset',
        appliedFiltersCount: 3,
      },
      expected: {
        sortActive: false,
        filtersActive: true,
        filtersBadgeVisible: true,
      },
    },
    {
      title: 'sort inactive when selected sort is missing',
      input: {
        selectedSortId: undefined,
        resetSortId: 'reset',
        appliedFiltersCount: 1,
      },
      expected: {
        sortActive: false,
        filtersActive: true,
        filtersBadgeVisible: true,
      },
    },
    {
      title: 'filters and badge inactive when applied filters count is zero',
      input: {
        selectedSortId: 'price_asc',
        resetSortId: 'reset',
        appliedFiltersCount: 0,
      },
      expected: {
        sortActive: true,
        filtersActive: false,
        filtersBadgeVisible: false,
      },
    },
    {
      title: 'negative applied filters count is clamped to zero',
      input: {
        selectedSortId: undefined,
        resetSortId: 'reset',
        appliedFiltersCount: -2,
      },
      expected: {
        sortActive: false,
        filtersActive: false,
        filtersBadgeVisible: false,
      },
    },
  ])('$title', ({ input, expected }) => {
    const state = resolveListingToolbarState(input);

    expect(state).toEqual(expected);
  });
});
