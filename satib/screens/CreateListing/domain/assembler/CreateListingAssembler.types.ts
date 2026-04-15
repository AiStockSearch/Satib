export type AssembleNextAction =
  | 'submit'
  | 'open_map'
  | 'fix_category'
  | 'fix_price'
  | 'fix_contacts'
  | 'upload_media';

export type AssembleBaseResult<TPayload> = {
  isValid: boolean;
  status: 'success' | 'invalid' | 'failed';
  errorKey?: string;
  payload?: TPayload;
  nextAction: AssembleNextAction;
  diagnostics: {
    regionResolveSource?: string;
    priceDecision?: 'fixed' | 'negotiable' | 'exchange' | 'free' | 'invalid';
    shouldUploadMedia?: boolean;
    shouldMergeCharacteristics?: boolean;
    hasEmail?: boolean;
    hasPhone?: boolean;
    hasUserId?: boolean;
  };
};
