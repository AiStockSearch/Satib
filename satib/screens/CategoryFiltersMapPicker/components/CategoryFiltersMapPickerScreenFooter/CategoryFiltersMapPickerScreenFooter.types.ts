import type { CategoryFiltersMapPickerScreenMergedStyles } from '../../CategoryFiltersMapPicker.screen.theming';

export type CategoryFiltersMapPickerScreenFooterProps = {
  styles: CategoryFiltersMapPickerScreenMergedStyles;
  paddingBottom: number;
  cancelLabel: string;
  saveLabel: string;
  onCancel: () => void;
  onSave: () => void;
};
