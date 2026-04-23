import { useMemo } from 'react';

import {
  isListingWizardStep0Valid,
  isListingWizardStep1Valid,
  isListingWizardStep4Valid,
  isListingWizardStep5Valid,
  isListingWizardStep6Valid,
  type ListingWizardCategoryNode,
  type ListingWizardDraft,
  type ListingWizardAction,
  type ListingWizardContactsDraft,
} from '@/features/listing-wizard';

import { useCreateListingPrefillFromMe } from './useCreateListingPrefillFromMe';
import { useCreateListingFlowOptions } from '../flow/CreateListingFlowProvider';

export function useCreateListingStepValidity({
  draft,
  dispatch,
  categoryTreeRoot,
}: {
  draft: ListingWizardDraft;
  dispatch: React.Dispatch<ListingWizardAction>;
  categoryTreeRoot: ListingWizardCategoryNode | null;
}) {
  const { flowMode } = useCreateListingFlowOptions();
  const tolerateStep0SingleSegmentNonLeaf = flowMode === 'republish' || flowMode === 'edit';

  const isStep0Valid = useMemo(
    () =>
      isListingWizardStep0Valid(draft, categoryTreeRoot, {
        tolerateStep0SingleSegmentNonLeaf,
      }),
    [draft, categoryTreeRoot, tolerateStep0SingleSegmentNonLeaf],
  );

  const isStep1Valid = useMemo(() => isListingWizardStep1Valid(draft.location), [draft.location]);

  const isStep4Valid = useMemo(() => isListingWizardStep4Valid(draft.description), [draft.description]);

  const isStep5Valid = useMemo(
    () =>
      isListingWizardStep5Valid({
        priceAmount: draft.priceAmount,
        options: draft.options,
        contactPhone: draft.contactPhone,
      }),
    [draft.contactPhone, draft.options, draft.priceAmount],
  );

  const isStep6Valid = useMemo(() => isListingWizardStep6Valid(draft.contacts as ListingWizardContactsDraft), [draft.contacts]);

  useCreateListingPrefillFromMe(draft.contacts, dispatch);

  return { isStep0Valid, isStep1Valid, isStep4Valid, isStep5Valid, isStep6Valid };
}

