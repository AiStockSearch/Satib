import { useCallback } from 'react';

import type { ListingWizardAction, ListingWizardStepIndex } from '@/features/listing-wizard';
import type { ListingWizardGoToStepDecision } from '@/features/listing-wizard/domain/go-to-step/types';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import type { CreateListingCustomText } from './useCreateListingCustomText';
import { toastForGoToStepDecision } from './createListingToasts';

export type UseCreateListingCtaHandlersInput = {
  stepIndex: ListingWizardStepIndex;
  dispatch: (action: ListingWizardAction) => void;
  /** На последних шагах вместо прямого `publish()` — открыть подтверждение. */
  requestPublish: () => void;
  nextDecision: ListingWizardGoToStepDecision;
  previewDecision: ListingWizardGoToStepDecision;
  toasts: CreateListingCustomText['toasts'];
};

export type UseCreateListingCtaHandlersResult = {
  onPressPrimaryCta: () => void;
  onPressSecondaryCta: () => void;
  onPressPreviewCta: () => void;
};

export function useCreateListingCtaHandlers(input: UseCreateListingCtaHandlersInput): UseCreateListingCtaHandlersResult {
  const { stepIndex, dispatch, requestPublish, nextDecision, previewDecision, toasts } = input;

  const onPressPrimaryCta = useCallback(() => {
    if (stepIndex >= 6) {
      if (!previewDecision.allowed) {
        dispatch({ type: 'WIZARD_GO_STEP', index: previewDecision.blockedStep });
        const toast = toastForGoToStepDecision(previewDecision, toasts);
        if (toast) showBriefHintToast(toast);
        return;
      }
      requestPublish();
      return;
    }

    if (!nextDecision.allowed) {
      dispatch({ type: 'WIZARD_GO_STEP', index: nextDecision.blockedStep });
      const toast = toastForGoToStepDecision(nextDecision, toasts);
      if (toast) showBriefHintToast(toast);
      return;
    }

    dispatch({ type: 'WIZARD_NEXT' });
  }, [dispatch, nextDecision, previewDecision, requestPublish, stepIndex, toasts]);

  const onPressSecondaryCta = useCallback(() => {
    dispatch({ type: 'WIZARD_BACK' });
  }, [dispatch]);

  const onPressPreviewCta = useCallback(() => {
    if (stepIndex >= 7) {
      dispatch({ type: 'WIZARD_GO_STEP', index: 6 });
      return;
    }

    if (!previewDecision.allowed) {
      dispatch({ type: 'WIZARD_GO_STEP', index: previewDecision.blockedStep });
      const toast = toastForGoToStepDecision(previewDecision, toasts);
      if (toast) showBriefHintToast(toast);
      return;
    }

    dispatch({ type: 'WIZARD_GO_STEP', index: 7 });
  }, [dispatch, previewDecision, stepIndex, toasts]);

  return { onPressPrimaryCta, onPressSecondaryCta, onPressPreviewCta };
}

