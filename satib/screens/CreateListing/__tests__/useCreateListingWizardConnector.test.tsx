/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook } from '@testing-library/react-native';
import { BackHandler } from 'react-native';

import { APP_ROUTER } from '@/constants/ROUTER';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { CreateListingProviders } from '../flow/CreateListingProviders';
import { useCreateListingWizardVm } from '../flow/CreateListingWizardVmContext';

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useFocusEffect: (cb: any) => cb(),
    useNavigation: () => ({ goBack: jest.fn(), navigate: jest.fn() }),
  };
});

jest.mock('@/features/listing-wizard', () => ({
  ...jest.requireActual('@/features/listing-wizard'),
  LISTING_WIZARD_DESCRIPTION_MAX_LEN: 9000,
  LISTING_WIZARD_DESCRIPTION_MIN_LEN: 40,
  LISTING_WIZARD_TITLE_MAX_LEN: 80,
  LISTING_WIZARD_TITLE_MIN_LEN: 16,
  isListingWizardStep0Valid: () => true,
  isListingWizardStep1Valid: () => true,
  isListingWizardStep4Valid: () => true,
  isListingWizardStep5Valid: () => true,
  isListingWizardStep6Valid: () => true,
  listingWizardCanGoToStep: () => ({ allowed: true }),
  mapCategoryTreeDtoToWizardNode: (x: any) => x,
  useListingWizard: () => ({
    state: {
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
          type: 'private',
          name: '',
          email: '',
          realtyHelpEnabled: false,
          phone: { countryId: 'uz', nationalDigits: '' },
        },
        contactPhone: '',
      },
    },
    dispatch: jest.fn(),
  }),
}));

jest.mock('@/hooks/useBottomTabsVisibility', () => ({
  useBottomTabsVisibility: () => ({
    hideBottomTabs: jest.fn(),
    showBottomTabs: jest.fn(),
  }),
}));

jest.mock('@/hooks/useSatibRuntimeSettings', () => ({
  useSatibRuntimeSettings: () => ({ locale: 'ru' }),
}));

jest.mock('@/api/users', () => ({
  useUserMeQuery: () => ({ data: null }),
}));

jest.mock('@/utils/phone', () => ({
  digitsOnly: (v: string) => String(v).replace(/\D/g, ''),
  getPhoneCountry: () => ({ nationalNumberLength: 9 }),
}));

jest.mock('../data', () => ({
  useListingWizardCategoriesTree: () => ({
    data: null,
    isLoading: false,
    isError: false,
    refetch: jest.fn(),
  }),
  useListingWizardCategorySchema: () => ({
    data: { schema: null },
    isLoading: false,
    isError: false,
    refetch: jest.fn(),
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

const mockPublishReset = jest.fn();
jest.mock('../hooks/usePublishListing', () => ({
  usePublishListing: () => ({
    state: { status: 'idle' },
    publish: jest.fn(),
    reset: mockPublishReset,
  }),
}));

jest.mock('../flow/CreateListingFlowProvider', () => ({
  ...jest.requireActual('../flow/CreateListingFlowProvider'),
  useCreateListingFlowOptions: () => ({ flowMode: 'create', sourceAdId: null }),
}));

jest.mock('../domain', () => ({
  resolveRepublishCategoryPath: () => null,
}));

describe('useCreateListingWizardConnector', () => {
  let useCreateListingWizardConnector: typeof import('../hooks/useCreateListingWizardConnector').useCreateListingWizardConnector;

  const navigation = {
    goBack: jest.fn(),
    navigate: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockPublishReset.mockClear();
    jest.spyOn(BackHandler, 'addEventListener').mockReturnValue({ remove: jest.fn() } as any);
    jest.spyOn(require('react-native'), 'useWindowDimensions').mockReturnValue({ width: 400 } as any);

    ({ useCreateListingWizardConnector } = require('../hooks/useCreateListingWizardConnector'));
  });

  it('navigates to HomeFeed on close moderation modal', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => <LinguiProvider>{children}</LinguiProvider>;

    const { result } = renderHook(
      () =>
        useCreateListingWizardConnector({
          navigation: navigation as any,
          route: { key: 'k1', name: APP_ROUTER.CreateListing } as any,
        } as any),
      { wrapper },
    );

    act(() => {
      result.current.viewProps.onCloseModerationModal();
    });

    expect(navigation.navigate).toHaveBeenCalledWith(APP_ROUTER.Home, { screen: APP_ROUTER.HomeFeed });
  });

  it('wires create flow through single root provider', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <LinguiProvider>
        <CreateListingProviders flowMode="create" sourceAdId={null}>
          {children}
        </CreateListingProviders>
      </LinguiProvider>
    );

    const { result } = renderHook(() => useCreateListingWizardVm(), { wrapper });
    expect(result.current.viewProps.stepIndex).toBe(0);
  });
});

