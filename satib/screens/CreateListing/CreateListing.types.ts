import type { ListingWizardStepCtaVm } from './CreateListingCta.types';
import type { ListingWizardStepIndex } from '@/features/listing-wizard';
import type { CatalogSelectWizardProps } from './components/CatalogSelectWizardView/types';
import type { MapsSelectWizardProps } from './components/MapsSelectWizard/types';
import type { CharacteristicWizardProps } from './components/CharacteriscticWizard/types';
import type { MediaDocumentsWizardProps } from './components/MediaDocumentsWizard/types';
import type { DescriptionWizardProps } from './components/DescriptionWizard/types';
import type { PriceContactsWizardProps } from './components/PriceContactsWizard/types';
import type { ContactsWizardProps } from './components/ContactsWizard/types';
import type { ListingPreviewWizardProps } from './components/ListingPreviewWizard/types';
import type { PublishListingProgressEntry } from './components/PublishListingProgressModal';

export type PublishProgressErrorSummaryVm = {
  stageLabel: string;
  message: string;
  httpLine: string | null;
  intentLabel: string | null;
  sourceLabel: string;
} | null;

export type ListingWizardStepVm = {
  index: ListingWizardStepIndex;
  title: string;
  testID: string;
};

export type CreateListingWizardStepProps = {
  step0: CatalogSelectWizardProps;
  step1: MapsSelectWizardProps;
  step2: CharacteristicWizardProps;
  step3: MediaDocumentsWizardProps;
  step4: DescriptionWizardProps;
  step5: PriceContactsWizardProps;
  step6: ContactsWizardProps;
  step7: ListingPreviewWizardProps;
};

export type CreateListingViewProps = {
  headerTitle: string;
  stepIndex: ListingWizardStepIndex;
  steps: ListingWizardStepVm[];
  stepProps: CreateListingWizardStepProps;
  ctaVm: ListingWizardStepCtaVm;
  /** Итоговая блокировка primary CTA (включая модалку подтверждения и прогон публикации). */
  ctaPrimaryDisabled: boolean;
  onPressHeaderBack: () => void;
  onPressHeaderHome: () => void;
  headerHomeAccessibilityLabel: string;
  onPressPrimaryCta: () => void;
  onPressSecondaryCta: () => void;
  onPressPreviewCta?: () => void;

  /** Модалка после успешной публикации (объявление на модерации). */
  moderationModalVisible: boolean;
  moderationModalTitle: string;
  moderationModalDescription: string;
  moderationModalButtonLabel: string;
  onCloseModerationModal: () => void;

  /** Модалка при 403 «объявление заблокировано» при сохранении черновика. */
  adBlockedModalVisible: boolean;
  adBlockedModalTitle: string;
  adBlockedModalDescription: string;
  adBlockedModalButtonLabel: string;
  onCloseAdBlockedModal: () => void;

  /** Модалка: внешний геокодинг недоступен, в черновике координатный fallback. */
  reverseGeocodeLimitModalVisible: boolean;
  reverseGeocodeLimitModalTitle: string;
  reverseGeocodeLimitModalDescription: string;
  reverseGeocodeLimitModalButtonLabel: string;
  onCloseReverseGeocodeLimitModal: () => void;

  /** Модалка подтверждения и журнала публикации. */
  publishProgressModalVisible: boolean;
  publishProgressModalMode: 'confirm' | 'publishRun';
  publishProgressModalConfirmTitle: string;
  publishProgressModalConfirmDescription: string;
  publishProgressModalYesLabel: string;
  publishProgressModalNoLabel: string;
  publishProgressModalRunTitle: string;
  publishProgressModalEntries: PublishListingProgressEntry[];
  publishProgressModalErrorSummary: PublishProgressErrorSummaryVm;
  publishProgressModalShowRunFooter: boolean;
  publishProgressModalRetryEnabled: boolean;
  publishProgressModalCloseLabel: string;
  publishProgressModalRetryLabel: string;
  publishProgressModalPublishRunDismissDisabled: boolean;
  onPublishProgressModalConfirmYes: () => void;
  onPublishProgressModalConfirmNo: () => void;
  onPublishProgressModalClose: () => void;
  onPublishProgressModalRetry: () => void;
  publishProgressModalTestIDPrefix: string;
};
