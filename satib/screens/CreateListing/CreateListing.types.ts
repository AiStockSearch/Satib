import type { FlatList, ViewToken } from 'react-native';

import type { ListingWizardStepCtaVm } from './CreateListingCta.types';
import type { ListingWizardStepIndex } from '@/features/listing-wizard';
import type { CatalogSelectWizardProps } from './components/CatalogSelectWizardView/types';
import type { MapsSelectWizardProps } from './components/MapsSelectWizard/types';
import type { CharacteriscticWizardProps } from './components/CharacteriscticWizard/types';
import type { MediaDocumentsWizardProps } from './components/MediaDocumentsWizard/types';
import type { DescriptionWizardProps } from './components/DescriptionWizard/types';
import type { PriceContactsWizardProps } from './components/PriceContactsWizard/types';
import type { ContactsWizardProps } from './components/ContactsWizard/types';
import type { ListingPreviewWizardProps } from './components/ListingPreviewWizard/types';

export type ListingWizardStepVm = {
  index: ListingWizardStepIndex;
  title: string;
  testID: string;
};

export type CreateListingWizardStepProps = {
  step0: CatalogSelectWizardProps;
  step1: MapsSelectWizardProps;
  step2: CharacteriscticWizardProps;
  step3: MediaDocumentsWizardProps;
  step4: DescriptionWizardProps;
  step5: PriceContactsWizardProps;
  step6: ContactsWizardProps;
  step7: ListingPreviewWizardProps;
};

export type CreateListingViewProps = {
  headerTitle: string;
  pageWidth: number;
  stepIndex: ListingWizardStepIndex;
  flatListRef: React.RefObject<FlatList<ListingWizardStepIndex> | null>;
  steps: ListingWizardStepVm[];
  stepProps: CreateListingWizardStepProps;
  /** Горизонтальный свайп между шагами (E1-S0: на шаге 0 только при валидном черновике). */
  horizontalScrollEnabled: boolean;
  ctaVm: ListingWizardStepCtaVm;
  onViewableItemsChanged: (info: { viewableItems: ViewToken[]; changed?: ViewToken[] }) => void;
  onScrollToIndexFailed: (info: { index: number; averageItemLength: number }) => void;
  onPressHeaderBack: () => void;
  onPressPrimaryCta: () => void;
  onPressSecondaryCta: () => void;
  onPressPreviewCta?: () => void;
};
