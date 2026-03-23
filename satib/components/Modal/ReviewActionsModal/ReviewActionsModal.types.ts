export type ReviewActionItem = {
  id: string;
  label: string;
  iconName: 'exclamationmark.shield';
};

export type ReviewActionsModalProps = {
  visible: boolean;
  closeLabel?: string;
  actions?: ReviewActionItem[];
  onClose: () => void;
  onSelectAction: (id: string) => void;
};

export type ReviewActionsModalScreenProps = {
  visible: boolean;
  closeLabel: string;
  actions: ReviewActionItem[];
  onClose: () => void;
  onSelectAction: (id: string) => void;
};
