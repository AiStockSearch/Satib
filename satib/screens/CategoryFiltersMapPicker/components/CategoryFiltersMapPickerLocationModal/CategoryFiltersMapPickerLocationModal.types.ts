export type CategoryFiltersMapPickerLocationModalProps = {
  visible: boolean;
  title: string;
  closeLabel: string;
  options: string[];
  onRequestClose: () => void;
  onSelectOption: (value: string) => void;
};
