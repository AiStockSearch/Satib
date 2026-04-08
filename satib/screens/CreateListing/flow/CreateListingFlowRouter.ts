import type { CreateListingFlowParamList } from './CreateListingFlowParamList';

export const CREATE_LISTING_FLOW_ROUTER = {
  Step0: 'CreateListingStep0',
  Step1: 'CreateListingStep1',
  Step2: 'CreateListingStep2',
  Step3: 'CreateListingStep3',
  Step4: 'CreateListingStep4',
  Step5: 'CreateListingStep5',
  Step6: 'CreateListingStep6',
  Step7: 'CreateListingStep7',
} as const satisfies Record<string, keyof CreateListingFlowParamList>;

