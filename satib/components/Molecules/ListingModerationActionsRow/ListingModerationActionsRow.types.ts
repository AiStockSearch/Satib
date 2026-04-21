export type ListingModerationActionsRowProps = {
  editLabel: string;
  onPressEdit: () => void;
  onPressDelete: () => void;
  /** Локализованная подпись для кнопки удаления (иконка без текста). */
  deleteAccessibilityLabel: string;
  editTestID?: string;
  deleteTestID?: string;
};
