export type CategoryFiltersMapPickerTopBarProps = {
  cityLabel: string;
  districtLabel: string;
  districtPlaceholder: string;
  activeFiltersCount: number;
  backAccessibilityLabel: string;
  onPressBack: () => void;
  onPressCity: () => void;
  onPressDistrict: () => void;
  onPressFilters: () => void;
};
