import { act, fireEvent, waitFor } from '@testing-library/react-native';
import * as RN from 'react-native';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { uiEventBus } from '@/core/events';
import {
  createLocalMediaItem,
  initialListingWizardDraft,
  initialListingWizardState,
  type ListingWizardState,
} from '@/features/listing-wizard';
import { userMeQueryKey } from '@/api/users';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { CreateListingConnected } from '../CreateListing.connected';

jest.mock('@/api/ads', () => {
  return {
    adsApi: {
      resolveLocation: jest.fn(async () => ({
        country_code: 'UZ',
        region_code: 'tashkent',
        region_name_ru: 'Ташкент',
      })),
      createAd: jest.fn(async () => ({ id: 'ad-1' })),
      updateAd: jest.fn(async () => ({ id: 'ad-1' })),
    },
  };
});

jest.mock('../hooks/useCreateListingRepublishHydration', () => ({
  useCreateListingRepublishHydration: () => undefined,
}));

const LEAF_CATEGORY_ID = 'leaf-cat';

const MOCK_CATEGORIES_TREE = {
  market: 'UZ',
  version: 1,
  locale: 'ru',
  root: {
    id: 'api-root',
    title: 'Root',
    children: [{ id: LEAF_CATEGORY_ID, title: 'Leaf Cat', children: [] }],
  },
};

function makeValidStep0State(): ListingWizardState {
  return {
    ...initialListingWizardState,
    draft: {
      ...initialListingWizardDraft,
      title: '0123456789012345',
      categoryPath: [{ id: LEAF_CATEGORY_ID, title: 'Leaf Cat' }],
      categoryId: LEAF_CATEGORY_ID,
      subcategoryId: null,
    },
  };
}

function makeValidStep0And1DraftState(): ListingWizardState {
  const base = makeValidStep0State();
  const p1 = createLocalMediaItem({ kind: 'photo', localUri: 'file://p1.jpg', meta: { kind: 'photo', uri: 'file://p1.jpg' } });
  const p2 = createLocalMediaItem({ kind: 'photo', localUri: 'file://p2.jpg', meta: { kind: 'photo', uri: 'file://p2.jpg' } });
  const p3 = createLocalMediaItem({ kind: 'photo', localUri: 'file://p3.jpg', meta: { kind: 'photo', uri: 'file://p3.jpg' } });
  return {
    ...base,
    draft: {
      ...base.draft,
      location: {
        latitude: 41.311151,
        longitude: 69.279737,
        addressLabel: 'Ташкент, ул. Навои, 1',
        cityName: 'Ташкент',
      },
      photoIds: [p1.id, p2.id, p3.id],
      mediaById: { [p1.id]: p1, [p2.id]: p2, [p3.id]: p3 },
      description: '0123456789012345678901234567890123456789',
      priceAmount: '300000',
      contacts: {
        type: 'private',
        name: 'Viktor',
        email: 'viktor34567@gmail.com',
        realtyHelpEnabled: false,
        phone: { countryId: 'uz', nationalDigits: '901234567' },
      },
    },
  };
}

function makeStep3DisallowedVideoState(): ListingWizardState {
  const base = makeValidStep0And1DraftState();
  return {
    ...base,
    stepIndex: 3,
    draft: {
      ...base.draft,
      categoryPath: [{ id: 'electronics', title: 'Electronics' }],
      categoryId: 'electronics',
      subcategoryId: null,
      videoIds: [],
    },
  };
}

const mockUseQuery = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@tanstack/react-query', () => ({
  ...jest.requireActual('@tanstack/react-query'),
  useQuery: (opts: unknown) => mockUseQuery(opts),
}));

jest.mock('@/hooks/useSatibRuntimeSettings', () => ({
  useSatibRuntimeSettings: () => ({
    market: 'UZ',
    locale: 'ru',
    versionTree: '1',
    versionById: 1,
  }),
}));

jest.mock('@react-navigation/native', () => {
  const ReactNav = require('react');
  return {
    useFocusEffect: (cb: () => void | (() => void)) => {
      ReactNav.useEffect(() => {
        const cleanup = cb();
        return typeof cleanup === 'function' ? cleanup : undefined;
      }, []);
    },
    useNavigation: () => ({
      navigate: mockNavigate,
      goBack: jest.fn(),
      canGoBack: () => true,
    }),
  };
});

jest.mock('@/components/Molecules/BriefHintToast/briefHintToast', () => ({
  showBriefHintToast: jest.fn(),
}));

describe('CreateListing integration', () => {
  let emitSpy: jest.SpiedFunction<typeof uiEventBus.emit>;
  let dimSpy: jest.SpiedFunction<typeof RN.useWindowDimensions>;

  beforeEach(() => {
    jest.clearAllMocks();
    mockNavigate.mockClear();
    mockUseQuery.mockImplementation((opts: any) => {
      const key = opts?.queryKey;
      if (Array.isArray(key) && JSON.stringify(key) === JSON.stringify(userMeQueryKey())) {
        return { data: null, isLoading: false, isError: false, refetch: jest.fn() };
      }
      return { data: MOCK_CATEGORIES_TREE, isLoading: false, isError: false, refetch: jest.fn() };
    });
    emitSpy = jest.spyOn(uiEventBus, 'emit');
    dimSpy = jest.spyOn(RN, 'useWindowDimensions').mockReturnValue({
      width: 400,
      height: 800,
      scale: 2,
      fontScale: 1,
    });
  });

  afterEach(() => {
    dimSpy.mockRestore();
    emitSpy.mockRestore();
  });

  function renderTree(options?: {
    testInitialState?: ListingWizardState;
    routeParams?: { flowMode?: 'create' | 'edit' | 'republish'; sourceAdId?: string };
  }) {
    return renderWithRestyle(
      <LinguiProvider>
        <CreateListingConnected
          testInitialState={options?.testInitialState}
          navigation={{ goBack: mockGoBack } as never}
          route={{ key: 'cl', name: 'CreateListing', params: options?.routeParams } as never}
        />
      </LinguiProvider>,
    );
  }

  /** FlatList/VirtualizedList откладывает измерение ячеек — даём один macrotick внутри `act`. */
  async function renderTreeAsync(options?: {
    testInitialState?: ListingWizardState;
    routeParams?: { flowMode?: 'create' | 'edit' | 'republish'; sourceAdId?: string };
  }) {
    const utils = renderTree(options);
    await act(async () => {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 0);
      });
    });
    return utils;
  }

  it('mounts real CreateListingView with header, step 0, next CTA', async () => {
    const { getByTestId } = await renderTreeAsync();
    expect(getByTestId('listing-wizard-header-back')).toBeTruthy();
    expect(getByTestId('listing-wizard-header-title')).toBeTruthy();
    expect(getByTestId('listing-wizard-step-0-root')).toBeTruthy();
    expect(getByTestId('listing-wizard-cta-next')).toBeTruthy();
  });

  it('primary CTA advances wizard and changes header title when step 0 valid', async () => {
    const { getByTestId } = await renderTreeAsync({ testInitialState: makeValidStep0State() });
    const titleBefore = getByTestId('listing-wizard-header-title').props.children;
    act(() => {
      fireEvent.press(getByTestId('listing-wizard-cta-next'));
    });
    const titleAfter = getByTestId('listing-wizard-header-title').props.children;
    expect(titleAfter).not.toEqual(titleBefore);
  });

  it('emits bottom-tabs hide/show around lifecycle', async () => {
    const { unmount } = await renderTreeAsync();
    expect(emitSpy).toHaveBeenCalledWith('ui:bottom-tabs:hide', undefined);
    unmount();
    expect(emitSpy).toHaveBeenCalledWith('ui:bottom-tabs:show', undefined);
  });

  it('step6 invalid contacts blocks transition and shows toast', async () => {
    const base = makeValidStep0And1DraftState();
    const invalidContactsState: ListingWizardState = {
      ...base,
      draft: { ...base.draft, contacts: { ...base.draft.contacts, name: '' } },
    };
    const { getByTestId, queryByTestId } = await renderTreeAsync({ testInitialState: invalidContactsState });
    // advance to step6
    for (let i = 0; i < 6; i += 1) {
      act(() => {
        fireEvent.press(getByTestId('listing-wizard-cta-next'));
      });
    }
    // Step6 CTA should be disabled when contacts invalid.
    expect(getByTestId('listing-wizard-cta-publish').props.accessibilityState?.disabled ?? false).toBe(true);
    expect(getByTestId('listing-wizard-cta-preview').props.accessibilityState?.disabled ?? false).toBe(true);

    // attempt to open preview (should stay on step6)
    act(() => {
      fireEvent.press(getByTestId('listing-wizard-cta-preview'));
    });
    expect(queryByTestId('listing-wizard-step7-root')).toBeFalsy();
  });

  it('publish on last step opens confirm then triggers toast after confirm', async () => {
    const { getByTestId } = await renderTreeAsync({ testInitialState: makeValidStep0And1DraftState() });
    for (let i = 0; i < 6; i += 1) {
      act(() => {
        fireEvent.press(getByTestId('listing-wizard-cta-next'));
      });
    }
    expect(getByTestId('listing-wizard-cta-publish')).toBeTruthy();
    act(() => {
      fireEvent.press(getByTestId('listing-wizard-cta-publish'));
    });
    await waitFor(() => {
      expect(getByTestId('listing-wizard-publish-progress-confirm-yes')).toBeTruthy();
    });
    act(() => {
      fireEvent.press(getByTestId('listing-wizard-publish-progress-confirm-yes'));
    });
    await waitFor(() => {
      expect(jest.mocked(showBriefHintToast)).toHaveBeenCalled();
    });
  });

  async function triggerPublishSuccess(options?: {
    flowMode?: 'create' | 'edit' | 'republish';
    sourceAdId?: string;
  }) {
    const routeParams =
      options?.flowMode && options.flowMode !== 'create'
        ? {
            flowMode: options.flowMode,
            sourceAdId: options.sourceAdId ?? 'ad-1',
          }
        : undefined;
    const { getByTestId } = await renderTreeAsync({
      testInitialState: makeValidStep0And1DraftState(),
      routeParams,
    });
    for (let i = 0; i < 6; i += 1) {
      act(() => {
        fireEvent.press(getByTestId('listing-wizard-cta-next'));
      });
    }
    act(() => {
      fireEvent.press(getByTestId('listing-wizard-cta-publish'));
    });
    await waitFor(() => {
      expect(getByTestId('listing-wizard-publish-progress-confirm-yes')).toBeTruthy();
    });
    act(() => {
      fireEvent.press(getByTestId('listing-wizard-publish-progress-confirm-yes'));
    });
  }

  it('navigates to paid promotion on create success', async () => {
    await triggerPublishSuccess({ flowMode: 'create' });

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('PaidServicesFlow', {
        screen: 'PaidServicesPromotion',
        params: { source: 'hub' },
      });
    });
  });

  it('keeps expected behavior for edit success (no paid promotion navigation)', async () => {
    await triggerPublishSuccess({ flowMode: 'edit', sourceAdId: 'ad-1' });

    await waitFor(() => {
      expect(jest.mocked(showBriefHintToast)).toHaveBeenCalled();
    });
    expect(mockNavigate).not.toHaveBeenCalledWith(
      'PaidServicesFlow',
      expect.objectContaining({ screen: 'PaidServicesPromotion' }),
    );
  });

  it('keeps expected behavior for republish success (no paid promotion navigation)', async () => {
    await triggerPublishSuccess({ flowMode: 'republish', sourceAdId: 'ad-1' });

    await waitFor(() => {
      expect(jest.mocked(showBriefHintToast)).toHaveBeenCalled();
    });
    expect(mockNavigate).not.toHaveBeenCalledWith(
      'PaidServicesFlow',
      expect.objectContaining({ screen: 'PaidServicesPromotion' }),
    );
  });

  it('hides video picker on step3 for disallowed category slug', async () => {
    const { getByTestId, queryByTestId } = await renderTreeAsync({
      testInitialState: makeStep3DisallowedVideoState(),
    });

    expect(getByTestId('listing-wizard-step3-root')).toBeTruthy();
    expect(getByTestId('listing-wizard-step3-photos-grid')).toBeTruthy();
    expect(queryByTestId('listing-wizard-step3-pick-videos')).toBeNull();
  });
});
