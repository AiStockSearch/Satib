import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useMemo } from 'react';

import type { ListingWizardStepIndex } from '@/features/listing-wizard';

import type { ListingWizardStepCtaVm } from '../CreateListingCta.types';

export type ListingWizardPatchPublishCta = 'none' | 'republish' | 'edit';

export function useListingWizardStepCtaVm(
  stepIndex: ListingWizardStepIndex,
  isStep0Valid: boolean,
  isStep1Valid: boolean,
  isStep4Valid: boolean,
  isStep5Valid: boolean,
  isStep6Valid: boolean,
  isReadyToPreviewOrPublish: boolean,
  patchPublishCta: ListingWizardPatchPublishCta = 'none',
): ListingWizardStepCtaVm {
  const { i18n } = useLingui();

  return useMemo(
    () => ({
      layout: stepIndex === 7 ? 'nextBack' : stepIndex >= 6 ? 'previewPublish' : 'nextBack',
      primaryLabel:
        stepIndex >= 6
          ? patchPublishCta === 'republish'
            ? i18n._(t`Опубликовать повторно`)
            : patchPublishCta === 'edit'
              ? i18n._(t`Сохранить изменения`)
              : i18n._(t`Опубликовать`)
          : i18n._(t`Далее`),
      secondaryLabel: i18n._(t`Назад`),
      /** «Назад» только в AppHeader; в доке остаётся «Далее» / превью+публикация. */
      showSecondary: false,
      primaryDisabled:
        stepIndex >= 6
          ? !isReadyToPreviewOrPublish
          : (stepIndex === 0 && !isStep0Valid) ||
            (stepIndex === 1 && !isStep1Valid) ||
            (stepIndex === 4 && !isStep4Valid) ||
            (stepIndex === 5 && !isStep5Valid) ||
            (stepIndex === 6 && !isStep6Valid),
      previewLabel: i18n._(t`Предпросмотр`),
    }),
    [
      stepIndex,
      isReadyToPreviewOrPublish,
      isStep0Valid,
      isStep1Valid,
      isStep4Valid,
      isStep5Valid,
      isStep6Valid,
      i18n,
      patchPublishCta,
    ],
  );
}
