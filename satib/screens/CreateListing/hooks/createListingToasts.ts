import type {
  ListingWizardGoToStepBlockReason,
  ListingWizardGoToStepDecision,
} from '@/features/listing-wizard/domain/go-to-step/types';

import type { CreateListingCustomText } from './useCreateListingCustomText';

export function toastForGoToStepReason(
  reason: ListingWizardGoToStepBlockReason,
  toasts: CreateListingCustomText['toasts'],
): string {
  switch (reason) {
    case 'step0_invalid':
      return toasts.fillTitleAndCategory;
    case 'step1_invalid':
      return toasts.pickAddressOnMap;
    case 'step2_loading':
      return toasts.waitCharacteristicsLoading;
    case 'step2_error':
      return toasts.characteristicsLoadError;
    case 'step2_invalid':
      return toasts.fillRequiredCharacteristics;
    case 'step3_invalid':
      return toasts.addMinPhotos;
    case 'step4_invalid':
      return toasts.enterMinDescriptionLen;
    case 'step5_invalid':
      return toasts.fillPrice;
    case 'step6_invalid':
      return toasts.fillContactDetails;
  }
}

export function toastForGoToStepDecision(
  decision: ListingWizardGoToStepDecision,
  toasts: CreateListingCustomText['toasts'],
): string | null {
  if (decision.allowed) return null;
  return toastForGoToStepReason(decision.reason, toasts);
}

