/**
 * Решение «можно ли перейти на шаг N» с учётом валидности уже заполненных шагов и gate схемы характеристик (шаг 2).
 * Вызывается из UI до `dispatch(WIZARD_GO_STEP)` чтобы не показывать недоступные шаги.
 */
import type { ListingWizardDraft, ListingWizardStepIndex } from '../../model/listingWizardState';
import { isListingWizardStep0Valid } from '../step0-validation';
import { isListingWizardStep1Valid } from '../step1-validation';
import { isListingWizardStep2Valid } from '../step2-validation';
import { isListingWizardStep3Valid } from '../step3-validation';
import { isListingWizardStep4Valid } from '../step4-validation';
import { isListingWizardStep5Valid } from '../step5-validation';
import { isListingWizardStep6Valid } from '../step6-validation';
import type { ListingWizardCategoryNode } from '../category-tree/types';

import type { ListingWizardGoToStepDecision, ListingWizardStep2Gate } from './types';

/**
 * Единый domain-guard для переходов вперёд / jump-to-step.
 * Назначение: нельзя открыть шаг N, если любой из шагов 0..N-1 невалиден.
 *
 * Back-навигация (toIndex <= fromIndex) всегда разрешена.
 */
export function listingWizardCanGoToStep(params: {
  fromIndex: ListingWizardStepIndex;
  toIndex: ListingWizardStepIndex;
  draft: ListingWizardDraft;
  categoryTreeRoot: ListingWizardCategoryNode | null;
  step2: ListingWizardStep2Gate;
  minPhotos: number;
  step0TolerateSingleSegmentNonLeaf?: boolean;
}): ListingWizardGoToStepDecision {
  if (params.toIndex <= params.fromIndex) {
    return { allowed: true };
  }

  // Step 0
  if (
    params.toIndex > 0 &&
    !isListingWizardStep0Valid(params.draft, params.categoryTreeRoot, {
      tolerateStep0SingleSegmentNonLeaf: params.step0TolerateSingleSegmentNonLeaf,
    })
  ) {
    return { allowed: false, blockedStep: 0, reason: 'step0_invalid' };
  }

  // Step 1
  if (params.toIndex > 1 && !isListingWizardStep1Valid(params.draft.location)) {
    return { allowed: false, blockedStep: 1, reason: 'step1_invalid' };
  }

  // Step 2 (requires schema gate)
  if (params.toIndex > 2) {
    if (params.step2.status === 'loading') {
      return { allowed: false, blockedStep: 2, reason: 'step2_loading' };
    }
    if (params.step2.status === 'error') {
      return { allowed: false, blockedStep: 2, reason: 'step2_error' };
    }
    if (
      !isListingWizardStep2Valid({
        schema: params.step2.schema,
        characteristics: params.draft.characteristics,
      })
    ) {
      return { allowed: false, blockedStep: 2, reason: 'step2_invalid' };
    }
  }

  // Step 3
  if (params.toIndex > 3 && !isListingWizardStep3Valid({ photoIds: params.draft.photoIds, minPhotos: params.minPhotos })) {
    return { allowed: false, blockedStep: 3, reason: 'step3_invalid' };
  }

  // Step 4
  if (params.toIndex > 4 && !isListingWizardStep4Valid(params.draft.description)) {
    return { allowed: false, blockedStep: 4, reason: 'step4_invalid' };
  }

  // Step 5
  if (
    params.toIndex > 5 &&
    !isListingWizardStep5Valid({
      priceAmount: params.draft.priceAmount,
      options: params.draft.options,
      contactPhone: params.draft.contactPhone,
    })
  ) {
    return { allowed: false, blockedStep: 5, reason: 'step5_invalid' };
  }

  // Step 6
  if (params.toIndex > 6 && !isListingWizardStep6Valid(params.draft.contacts)) {
    return { allowed: false, blockedStep: 6, reason: 'step6_invalid' };
  }

  return { allowed: true };
}

