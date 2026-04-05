import type { FlatList, ViewToken } from 'react-native';

import type { ListingWizardStepIndex } from '@/features/listing-wizard';

export type ListingWizardStepVm = {
  index: ListingWizardStepIndex;
  title: string;
  testID: string;
};

export type CreateListingViewProps = {
  headerTitle: string;
  pageWidth: number;
  stepIndex: ListingWizardStepIndex;
  flatListRef: React.RefObject<FlatList<ListingWizardStepIndex> | null>;
  steps: ListingWizardStepVm[];
  onViewableItemsChanged: (info: { viewableItems: ViewToken[]; changed?: ViewToken[] }) => void;
  onScrollToIndexFailed: (info: { index: number; averageItemLength: number }) => void;
  onPressHeaderBack: () => void;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  showSecondaryCta: boolean;
  onPressPrimaryCta: () => void;
  onPressSecondaryCta: () => void;
};
