import type { CategoryAttrDto } from '@/api/categories/categoriesApi';

import type { ListingWizardStepIndex } from '../../model/listingWizardState';

export type ListingWizardStep2Gate =
  | { status: 'ready'; schema: CategoryAttrDto[] | null | undefined }
  | { status: 'loading' }
  | { status: 'error' };

export type ListingWizardGoToStepBlockReason =
  | 'step0_invalid'
  | 'step1_invalid'
  | 'step2_loading'
  | 'step2_error'
  | 'step2_invalid'
  | 'step3_invalid'
  | 'step4_invalid'
  | 'step5_invalid'
  | 'step6_invalid';

export type ListingWizardGoToStepDecision =
  | { allowed: true }
  | { allowed: false; blockedStep: ListingWizardStepIndex; reason: ListingWizardGoToStepBlockReason };

