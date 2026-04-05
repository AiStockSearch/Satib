import type { CategoryFiltersMapPickerScreenMergedStyles } from '../../CategoryFiltersMapPicker.screen.theming';

export type CategoryFiltersMapPickerCoordinatePanelProps = {
  styles: CategoryFiltersMapPickerScreenMergedStyles;
  bottom: number;
  coordinateLatLabel: string;
  coordinateLngLabel: string;
  coordinateAddressLabel: string;
  lat: string;
  lng: string;
  address: string;
  hideAddressField: boolean;
  onChangeLat: (v: string) => void;
  onChangeLng: (v: string) => void;
  onChangeAddress: (v: string) => void;
  onBlurCoordinateFields: () => void;
};
