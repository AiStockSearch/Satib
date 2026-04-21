export type ListingToolbarStateInput = {
  selectedSortId?: string;
  resetSortId: string;
  appliedFiltersCount: number;
};

export type ListingToolbarState = {
  sortActive: boolean;
  filtersActive: boolean;
  filtersBadgeVisible: boolean;
};

export const resolveListingToolbarState = ({
  selectedSortId,
  resetSortId,
  appliedFiltersCount,
}: ListingToolbarStateInput): ListingToolbarState => {
  const normalizedAppliedFiltersCount = Math.max(0, appliedFiltersCount);
  const sortActive = Boolean(selectedSortId) && selectedSortId !== resetSortId;
  const filtersActive = normalizedAppliedFiltersCount > 0;

  return {
    sortActive,
    filtersActive,
    filtersBadgeVisible: filtersActive,
  };
};
