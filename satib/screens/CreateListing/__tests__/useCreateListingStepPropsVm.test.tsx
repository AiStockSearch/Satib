/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook } from '@testing-library/react-native';
import { render } from '@testing-library/react-native';
import { I18nProvider } from '@lingui/react';
import { i18n as linguiI18n, setupI18n } from '@lingui/core';

import { useCreateListingStepPropsVm } from '../hooks/useCreateListingStepPropsVm';
import { ListingPreviewWizard } from '../components/ListingPreviewWizard';
import { createInitialListingWizardDraft } from '@/features/listing-wizard/model/listingWizardState';
import { FAVORITES_DEFAULT_IMAGE_URI } from '@/constants/favorites';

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
const mockUseUserMeQuery = jest.fn(() => ({
  data: { name: 'Профиль Имя', averageRating: '4.7', totalReviews: 12 },
}));

jest.mock('@/hooks/useSatibRuntimeSettings', () => ({
  useSatibRuntimeSettings: () => ({ locale: 'ru', market: 'uz' }),
}));

jest.mock('@/api/users', () => ({
  useUserMeQuery: (args: { enabled: boolean }) => mockUseUserMeQuery(args),
}));

jest.mock('@shopify/restyle', () => {
  const actual = jest.requireActual('@shopify/restyle');
  return {
    ...actual,
    useTheme: () => ({
      colors: {
        backgroundRegular: '#fff',
        backgroundSurface: '#fff',
        borderSubtle: '#ddd',
      },
    }),
  };
});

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
    misc: {
      headerGoHomeAccessibilityLabel: 'На главную',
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
    applyManualAddress: jest.fn(),
    addressForm: {
      regionName: '',
      cityName: '',
      districtName: '',
      postalCode: '',
      street: '',
      houseNumber: '',
      apartment: '',
    },
    submitManualAddressToMap: jest.fn().mockResolvedValue(true),
    manualAddressMapSubmitLoading: false,
    manualAddressMapSubmitErrorKey: null,
    clearManualAddressMapSubmitError: jest.fn(),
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
    onPressHeaderHome: jest.fn(),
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

const mockListingPreviewWizardViewSpy = jest.fn(() => null);

jest.mock('../components/ListingPreviewWizard/screen', () => ({
  ListingPreviewWizardView: (props: unknown) => mockListingPreviewWizardViewSpy(props),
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
    vehicleKind: null as import('@/api/ads/vehicleAttributes.types').VehicleKind | null,
    setVehicleKind: jest.fn(),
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

  it('disables useUserMeQuery outside preview step', () => {
    renderHook(() =>
      useCreateListingStepPropsVm({
        ...(baseArgs as any),
        state: {
          ...baseState,
          stepIndex: 6,
          draft: {
            ...baseState.draft,
            contacts: { ...baseState.draft.contacts, name: '' },
          },
        },
      }),
    );

    expect(mockUseUserMeQuery).toHaveBeenCalledWith({ enabled: false });
  });

  it('enables useUserMeQuery on preview step when name exists', () => {
    renderHook(() =>
      useCreateListingStepPropsVm({
        ...(baseArgs as any),
        state: {
          ...baseState,
          stepIndex: 7,
          draft: {
            ...baseState.draft,
            contacts: { ...baseState.draft.contacts, name: '  Алиса  ' },
          },
        },
      }),
    );

    expect(mockUseUserMeQuery).toHaveBeenCalledWith({ enabled: true });
  });

  it('enables useUserMeQuery on preview step when name is empty', () => {
    renderHook(() =>
      useCreateListingStepPropsVm({
        ...(baseArgs as any),
        state: {
          ...baseState,
          stepIndex: 7,
          draft: {
            ...baseState.draft,
            contacts: { ...baseState.draft.contacts, name: '   ' },
          },
        },
      }),
    );

    expect(mockUseUserMeQuery).toHaveBeenCalledWith({ enabled: true });
  });
});

describe('ListingPreviewWizard preview card vm integration', () => {
  linguiI18n.load('ru', {});
  linguiI18n.activate('ru');

  const i18n = setupI18n();
  i18n.load('ru', {});
  i18n.activate('ru');

  const copyStub = {
    titleLabel: '',
    categoryLabel: '',
    locationLabel: '',
    descriptionLabel: '',
    priceLabel: '',
    contactsLabel: '',
    contactNameLabel: '',
    contactEmailLabel: '',
    contactPhoneLabel: '',
    realtyHelpLabel: '',
  };

  const renderListingPreview = (
    draft: ReturnType<typeof createInitialListingWizardDraft>,
    priceContactsMode: 'price' | 'free' | 'exchange' = 'free',
  ) =>
    render(
      <I18nProvider i18n={i18n}>
        <ListingPreviewWizard
          draft={draft}
          priceContactsMode={priceContactsMode}
          schema={null}
          lang="ru"
          yesLabel="Да"
          noLabel="Нет"
          currencyCode="UZS"
          negotiableLabel="Договорная"
          exchangeLabel="Обмен"
          freeLabel="Бесплатно"
          priceFromPrefix="Цена от"
          copy={copyStub}
        />
      </I18nProvider>,
    );

  beforeEach(() => {
    mockListingPreviewWizardViewSpy.mockClear();
  });

  it('uses draft-first values and fallback defaults for preview card fields', () => {
    const draft = createInitialListingWizardDraft();
    draft.title = '  ';
    draft.priceAmount = '';
    draft.contacts.name = '';
    draft.photoIds = ['photo-1'];
    draft.mediaById = {
      'photo-1': { id: 'photo-1', kind: 'photo', localUri: 'file:///tmp/preview-1.jpg' },
    };

    const { rerender } = renderListingPreview(draft);

    const firstCallProps = mockListingPreviewWizardViewSpy.mock.calls.at(-1)?.[0] as any;
    expect(firstCallProps.vm.title).toBe('Название объявления');
    expect(firstCallProps.vm.priceText).toBe('Бесплатно');
    expect(firstCallProps.vm.images[0]).toEqual(
      expect.objectContaining({ source: { uri: 'file:///tmp/preview-1.jpg' } }),
    );
    expect(firstCallProps.uiState.seller.name).toBe('Вы');

    const nextDraft = {
      ...draft,
      title: 'PlayStation 5',
      priceAmount: '250000',
      photoIds: [],
      contacts: {
        ...draft.contacts,
        name: '  Алиса  ',
      },
    };

    rerender(
      <I18nProvider i18n={i18n}>
        <ListingPreviewWizard
          draft={nextDraft}
          priceContactsMode="price"
          schema={null}
          lang="ru"
          yesLabel="Да"
          noLabel="Нет"
          currencyCode="UZS"
          negotiableLabel="Договорная"
          exchangeLabel="Обмен"
          freeLabel="Бесплатно"
          priceFromPrefix="Цена от"
          copy={copyStub}
        />
      </I18nProvider>,
    );

    const secondCallProps = mockListingPreviewWizardViewSpy.mock.calls.at(-1)?.[0] as any;
    expect(secondCallProps.vm.title).toBe('PlayStation 5');
    expect(secondCallProps.vm.priceText.replace(/\s/g, ' ')).toBe('Цена от 250 000.00 UZS');
    expect(secondCallProps.vm.images[0]).toEqual(
      expect.objectContaining({ uri: FAVORITES_DEFAULT_IMAGE_URI }),
    );
    expect(secondCallProps.uiState.seller.name).toBe('Алиса');
  });

  it('keeps negotiable label from preview vm when draft is negotiable', () => {
    const draft = createInitialListingWizardDraft();
    draft.options.negotiable = true;
    draft.priceAmount = '';

    renderListingPreview(draft);

    const props = mockListingPreviewWizardViewSpy.mock.calls.at(-1)?.[0] as any;
    expect(props.vm.priceText).toBe('Договорная');
  });

  it('uses freeLabel in preview when draft has no amount and no negotiable/exchange flags', () => {
    const draft = createInitialListingWizardDraft();
    draft.priceAmount = '';
    draft.options.negotiable = false;
    draft.options.exchangePossible = false;

    renderListingPreview(draft, 'free');

    const props = mockListingPreviewWizardViewSpy.mock.calls.at(-1)?.[0] as any;
    expect(props.vm.priceText).toBe('Бесплатно');
  });

  it('shows negotiable label on price tab when amount is empty', () => {
    const draft = createInitialListingWizardDraft();
    draft.priceAmount = '';
    draft.options.negotiable = false;
    draft.options.exchangePossible = false;

    renderListingPreview(draft, 'price');

    const props = mockListingPreviewWizardViewSpy.mock.calls.at(-1)?.[0] as any;
    expect(props.vm.priceText).toBe('Договорная');
  });

  it('uses exchangeLabel in preview when draft.options.exchangePossible is true', () => {
    const draft = createInitialListingWizardDraft();
    draft.options.exchangePossible = true;
    draft.options.negotiable = false;
    draft.priceAmount = '';

    renderListingPreview(draft);

    const props = mockListingPreviewWizardViewSpy.mock.calls.at(-1)?.[0] as any;
    expect(props.vm.priceText).toBe('Обмен');
  });

  it('uses profile name when preview draft contact name is empty', () => {
    const draft = createInitialListingWizardDraft();
    draft.contacts.name = '   ';
    draft.photoIds = [];

    render(
      <I18nProvider i18n={i18n}>
        <ListingPreviewWizard
          draft={draft}
          priceContactsMode="free"
          schema={null}
          lang="ru"
          yesLabel="Да"
          noLabel="Нет"
          currencyCode="UZS"
          negotiableLabel="Договорная"
          exchangeLabel="Обмен"
          freeLabel="Бесплатно"
          priceFromPrefix="Цена от"
          profileSellerName="Профиль Имя"
          profileSellerRatingText="4.7"
          profileSellerReviewsText="12"
          copy={copyStub}
        />
      </I18nProvider>,
    );

    const props = mockListingPreviewWizardViewSpy.mock.calls.at(-1)?.[0] as any;
    expect(props.uiState.seller.name).toBe('Профиль Имя');
    expect(props.uiState.seller.ratingText).toBe('4.7');
    expect(props.uiState.seller.reviewsText).toBe('12');
  });
});
