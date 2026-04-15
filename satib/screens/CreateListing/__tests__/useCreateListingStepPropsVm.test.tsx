/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook } from '@testing-library/react-native';

import { useCreateListingStepPropsVm } from '../hooks/useCreateListingStepPropsVm';

const mockFlowOptions = {
  flowMode: 'create' as 'create' | 'edit' | 'republish',
  sourceAdId: null as string | null,
};

const mockPublishState = {
  status: 'idle' as 'idle' | 'success' | 'failed' | 'uploading',
  errorMessage: null as string | null,
  persistHttpStatus: null as number | null,
  failureSource: null as 'network' | 'server' | 'validation' | null,
};

jest.mock('@/hooks/useSatibRuntimeSettings', () => ({
  useSatibRuntimeSettings: () => ({ locale: 'ru' }),
}));

jest.mock('../flow/CreateListingFlowProvider', () => ({
  useCreateListingFlowOptions: () => mockFlowOptions,
}));

jest.mock('../hooks/useCreateListingCustomText', () => ({
  useCreateListingCustomText: () => ({
    steps: [{ title: 'Step 0' }],
    toasts: {
      geolocationFailed: 'geo failed',
      needCategory: 'need category',
      needFullCategoryPath: 'need full path',
    },
    step0: {
      modalSlot0Title: 'slot0',
      modalSlot1Title: 'slot1',
      modalSlot2Title: 'slot2',
      closeLabel: 'close',
      categoryModalSearchPlaceholder: 'search',
    },
    moderationModal: {
      title: 'Moderation',
      description: 'Wait moderation',
      buttonLabel: 'Ok',
    },
    adBlockedModal: {
      title: 'Blocked',
      fallbackDescription: 'Fallback',
      buttonLabel: 'Close',
    },
    reverseGeocodeLimitModal: {
      title: 'Limit',
      description: 'Description',
      buttonLabel: 'Close',
    },
    publishProgressModal: {
      confirmTitle: 'Confirm',
      confirmDescription: 'Confirm desc',
      yesLabel: 'Yes',
      noLabel: 'No',
      runTitle: 'Run',
      closeRunLabel: 'Close',
      retryRunLabel: 'Retry',
      errorSourceServer: 'Server',
      errorSourceNetwork: 'Network',
      errorSourceValidation: 'Validation',
      stageLabelMedia: 'Media',
      stageLabelPersist: 'Persist',
      stageLabelValidation: 'Validation',
      intentUpdateLabel: 'Update',
      intentCreateLabel: 'Create',
      formatHttpLine: (status: number) => `HTTP ${status}`,
      formatLogLine: (entry: { messageKey?: string; id: string }) => entry.messageKey ?? entry.id,
    },
  }),
}));

jest.mock('../hooks/useListingWizardStep1', () => ({
  useListingWizardStep1: () => ({
    searchQuery: '',
    setSearchQuery: jest.fn(),
    suggestions: [],
    searchLoading: false,
    onSelectSuggestion: jest.fn(),
    onMapPickCoordinate: jest.fn(),
    onMyLocationPress: jest.fn(),
  }),
}));

jest.mock('../hooks/useListingWizardMedia', () => ({
  useListingWizardMedia: () => ({
    photoIds: [],
    videoIds: [],
    mediaById: {},
    onAddPhotos: jest.fn(),
    onRemovePhotoAt: jest.fn(),
    onReorderPhotos: jest.fn(),
    onAddVideo: jest.fn(),
    onRemoveVideoAt: jest.fn(),
  }),
}));

jest.mock('../hooks/useListingWizardStepCtaVm', () => ({
  useListingWizardStepCtaVm: () => ({
    layout: 'nextBack',
    primaryLabel: 'Next',
    secondaryLabel: 'Back',
    showSecondary: false,
    primaryDisabled: false,
    previewLabel: 'Preview',
  }),
}));

jest.mock('../hooks/useCreateListingBackHandler', () => ({
  useCreateListingBackHandler: () => ({
    categoryPickerOpenRef: { current: false },
    pickerCloseSignal: 0,
  }),
}));

jest.mock('../hooks/useCreateListingWizardGate', () => ({
  useCreateListingWizardGate: () => ({
    nextDecision: { allowed: true },
    previewDecision: { allowed: true },
  }),
}));

jest.mock('../hooks/useCreateListingCtaHandlers', () => ({
  useCreateListingCtaHandlers: () => ({
    onPressPrimaryCta: jest.fn(),
    onPressSecondaryCta: jest.fn(),
    onPressPreviewCta: jest.fn(),
  }),
}));

jest.mock('../hooks/useCreateListingNavigationHandlers', () => ({
  useCreateListingNavigationHandlers: () => ({
    onPressHeaderBack: jest.fn(),
    onCloseModerationModal: jest.fn(),
  }),
}));

jest.mock('../hooks/buildCreateListingStepProps', () => ({
  buildCreateListingStepProps: () => ({}),
}));

jest.mock('../domain/media', () => ({
  createMediaPolicy: () => ({ maxPhotos: 20 }),
}));

jest.mock('../hooks/usePublishListing', () => ({
  usePublishListing: () => ({
    state: mockPublishState,
    isLocked: false,
    canRetryFailedMedia: false,
    publish: jest.fn(async () => undefined),
    reset: jest.fn(),
    retryFailed: jest.fn(async () => undefined),
  }),
}));

describe('useCreateListingStepPropsVm publish success routing', () => {
  const navigation = {
    goBack: jest.fn(),
    navigate: jest.fn(),
  };

  const baseState = {
    stepIndex: 0,
    draft: {
      title: '',
      categoryPath: [],
      categoryId: null,
      subcategoryId: null,
      categoryIdTrail: null,
      categoryBreadcrumbLabel: null,
      location: { latitude: null, longitude: null, addressLabel: '' },
      characteristics: {},
      photoIds: [],
      videoIds: [],
      mediaById: {},
      description: '',
      priceAmount: '',
      options: { exchangePossible: false, deliveryAvailable: false, negotiable: false },
      contacts: {
        type: 'private' as const,
        name: '',
        email: '',
        realtyHelpEnabled: false,
        phone: { countryId: 'uz', nationalDigits: '' },
      },
      contactPhone: '',
    },
  };

  const baseArgs = {
    navigation,
    state: baseState,
    dispatch: jest.fn(),
    categoryTreeRoot: null,
    treeQuery: { isLoading: false, isError: false, data: null },
    schemaQuery: { isLoading: false, isError: false, data: { schema: null } },
    isStep0Valid: true,
    isStep1Valid: true,
    isStep4Valid: true,
    isStep5Valid: true,
    isStep6Valid: true,
  };

  const publishSuccessAndGetResult = () => {
    const hook = renderHook(() => useCreateListingStepPropsVm(baseArgs as any));

    act(() => {
      mockPublishState.status = 'success';
      hook.rerender(undefined);
    });

    return hook.result;
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockFlowOptions.flowMode = 'create';
    mockFlowOptions.sourceAdId = null;
    mockPublishState.status = 'idle';
    mockPublishState.errorMessage = null;
    mockPublishState.persistHttpStatus = null;
    mockPublishState.failureSource = null;
  });

  it('create: navigates to PaidServicesFlow on publish success', () => {
    const result = publishSuccessAndGetResult();

    expect(navigation.navigate).toHaveBeenCalledWith('PaidServicesFlow', {
      screen: 'PaidServicesPromotion',
      params: { source: 'hub' },
    });
    expect(result.current.viewProps.moderationModalVisible).toBe(false);
  });

  it('edit: does not navigate to PaidServicesFlow and shows moderation completion', () => {
    mockFlowOptions.flowMode = 'edit';
    mockFlowOptions.sourceAdId = 'ad-1';

    const result = publishSuccessAndGetResult();

    expect(navigation.navigate).not.toHaveBeenCalledWith(
      'PaidServicesFlow',
      expect.objectContaining({ screen: 'PaidServicesPromotion' }),
    );
    expect(result.current.viewProps.moderationModalVisible).toBe(true);
    expect(result.current.viewProps.moderationModalTitle).toBe('Moderation');
    expect(result.current.viewProps.moderationModalDescription).toBe('Wait moderation');
  });

  it('republish: does not navigate to PaidServicesFlow and shows moderation completion', () => {
    mockFlowOptions.flowMode = 'republish';
    mockFlowOptions.sourceAdId = 'ad-1';

    const result = publishSuccessAndGetResult();

    expect(navigation.navigate).not.toHaveBeenCalledWith(
      'PaidServicesFlow',
      expect.objectContaining({ screen: 'PaidServicesPromotion' }),
    );
    expect(result.current.viewProps.moderationModalVisible).toBe(true);
    expect(result.current.viewProps.moderationModalTitle).toBe('Moderation');
    expect(result.current.viewProps.moderationModalDescription).toBe('Wait moderation');
  });

  it('edit without sourceAdId: treats success as create and routes to PaidServicesFlow', () => {
    mockFlowOptions.flowMode = 'edit';
    mockFlowOptions.sourceAdId = null;

    const result = publishSuccessAndGetResult();

    expect(navigation.navigate).toHaveBeenCalledWith('PaidServicesFlow', {
      screen: 'PaidServicesPromotion',
      params: { source: 'hub' },
    });
    expect(result.current.viewProps.moderationModalVisible).toBe(false);
  });

  it('republish without sourceAdId: treats success as create and routes to PaidServicesFlow', () => {
    mockFlowOptions.flowMode = 'republish';
    mockFlowOptions.sourceAdId = null;

    const result = publishSuccessAndGetResult();

    expect(navigation.navigate).toHaveBeenCalledWith('PaidServicesFlow', {
      screen: 'PaidServicesPromotion',
      params: { source: 'hub' },
    });
    expect(result.current.viewProps.moderationModalVisible).toBe(false);
  });
});
