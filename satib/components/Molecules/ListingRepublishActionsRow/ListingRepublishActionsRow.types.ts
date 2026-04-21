export type ListingRepublishActionsRowProps = {
  republishLabel: string;
  onPressRepublish: () => void;
  onPressDelete: () => void;
  deleteAccessibilityLabel: string;
  republishTestID?: string;
  deleteTestID?: string;
};
