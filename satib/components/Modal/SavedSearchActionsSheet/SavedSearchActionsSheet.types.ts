export type SavedSearchActionsSheetProps = {
  visible: boolean;
  title: string;
  description?: string;
  applyLabel: string;
  editLabel: string;
  onApply: () => void;
  onEdit: () => void;
  onClose: () => void;
  testIDPrefix?: string;
};

