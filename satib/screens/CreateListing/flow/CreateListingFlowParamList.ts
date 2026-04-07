export type CreateListingFlowMode = 'create' | 'edit';

/**
 * Входные params должны быть “тонкими” (small options).
 * Draft формы хранится в flow-level store/provider, не в route params.
 */
export type CreateListingFlowParamList = {
  CreateListingStep0: { mode?: CreateListingFlowMode; initialStep?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 } | undefined;
  CreateListingStep1: undefined;
  CreateListingStep2: undefined;
  CreateListingStep3: undefined;
  CreateListingStep4: undefined;
  CreateListingStep5: undefined;
  CreateListingStep6: undefined;
  CreateListingStep7: undefined;
};

