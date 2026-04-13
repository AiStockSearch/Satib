export type ListingPromoPillIconKind = 'lightning' | 'crown' | 'none';

export type ListingPromoPillSizePreset = 'grid' | 'cover';

export type ListingPromoPillProps = {
  label: string;
  iconKind: ListingPromoPillIconKind;
  backgroundColor: string;
  textColor: string;
  borderColor: string;
  testID: string;
  sizePreset?: ListingPromoPillSizePreset;
  /** VoiceOver / TalkBack; по умолчанию совпадает с `label`. */
  accessibilityLabel?: string;
};
