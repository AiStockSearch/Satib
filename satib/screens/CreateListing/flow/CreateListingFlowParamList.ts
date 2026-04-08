export type CreateListingFlowMode = 'create' | 'edit';

/** Режим верхнего уровня App-экрана CreateListing (create vs повторная публикация / редактирование). */
export type CreateListingAppFlowMode = 'create' | 'republish' | 'edit';

/**
 * Входные params должны быть “тонкими” (small options).
 * Draft формы хранится в flow-level store/provider, не в route params.
 */
export type CreateListingFlowParamList = {
  CreateListingStep0: undefined;
  CreateListingStep1: undefined;
  CreateListingStep2: undefined;
  CreateListingStep3: undefined;
  CreateListingStep4: undefined;
  CreateListingStep5: undefined;
  CreateListingStep6: undefined;
  CreateListingStep7: undefined;
};

