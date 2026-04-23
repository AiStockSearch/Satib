import type { ListingWizardDraft, ListingWizardStepIndex } from '@/features/listing-wizard';
import type { ListingWizardCategoryNode } from '@/features/listing-wizard/domain/category-tree/types';
import { listingWizardCanGoToStep } from '@/features/listing-wizard';
import type {
  ListingWizardGoToStepDecision,
  ListingWizardStep2Gate,
} from '@/features/listing-wizard/domain/go-to-step/types';

export type UseCreateListingWizardGateInput = {
  stepIndex: ListingWizardStepIndex;
  draft: ListingWizardDraft;
  categoryTreeRoot: ListingWizardCategoryNode | null;
  step2Gate: ListingWizardStep2Gate;
  minPhotos: number;
  /** republish/edit: путь с бэка может заканчиваться на не-лист (один сегмент). */
  step0TolerateSingleSegmentNonLeaf: boolean;
};

export type UseCreateListingWizardGateResult = {
  nextDecision: ListingWizardGoToStepDecision;
  previewDecision: ListingWizardGoToStepDecision;
};

export function useCreateListingWizardGate(input: UseCreateListingWizardGateInput): UseCreateListingWizardGateResult {
  const { stepIndex, categoryTreeRoot, draft, step2Gate, minPhotos, step0TolerateSingleSegmentNonLeaf } = input;

  const nextToIndex = Math.min(7, (stepIndex + 1) as number) as ListingWizardStepIndex;

  const nextDecision: ListingWizardGoToStepDecision = listingWizardCanGoToStep({
    fromIndex: stepIndex,
    toIndex: nextToIndex,
    draft,
    categoryTreeRoot,
    step2: step2Gate,
    minPhotos,
    step0TolerateSingleSegmentNonLeaf,
  });

  const previewDecision: ListingWizardGoToStepDecision = listingWizardCanGoToStep({
    fromIndex: stepIndex,
    toIndex: 7,
    draft,
    categoryTreeRoot,
    step2: step2Gate,
    minPhotos,
    step0TolerateSingleSegmentNonLeaf,
  });

  return { nextDecision, previewDecision };
}

