export type CategoryFiltersMapPickerLocationModalProps = {
  visible: boolean;
  title: string;
  closeLabel: string;
  options: string[];
  onClose: () => void;
  onSelectOption: (value: string) => void;
  testID?: string;
};

