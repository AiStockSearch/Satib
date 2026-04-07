/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';
import * as RN from 'react-native';

import { uiEventBus } from '@/core/events';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import {
  createLocalMediaItem,
  initialListingWizardDraft,
  initialListingWizardState,
  type ListingWizardState,
} from '@/features/listing-wizard';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { CreateListingConnected } from './CreateListing.connected';

let capturedProps: Record<string, unknown> | undefined;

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

/** Шаг 0 валиден + черновик адреса (чтобы «Далее» с шага 1 не блокировался в матричных тестах). */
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
      },
      photoIds: [p1.id, p2.id, p3.id],
      mediaById: { [p1.id]: p1, [p2.id]: p2, [p3.id]: p3 },
      description: '0123456789012345678901234567890123456789',
      priceAmount: '300000',
    },
  };
}

function makeInvalidStep5State(): ListingWizardState {
  const base = makeValidStep0And1DraftState();
  return {
    ...base,
    stepIndex: 5,
    draft: {
      ...base.draft,
      priceAmount: '',
      options: { ...base.draft.options, exchangePossible: false, negotiable: false },
    },
  };
}

const mockUseQuery = jest.fn();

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

jest.mock('./CreateListing.screen', () => ({
  CreateListingView: (props: Record<string, unknown>) => {
    capturedProps = props;
    return null;
  },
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
  };
});

const mockGoBack = jest.fn();

jest.mock('@/components/Molecules/BriefHintToast/briefHintToast', () => ({
  showBriefHintToast: jest.fn(),
}));

describe('CreateListing.connected', () => {
  let emitSpy: jest.SpiedFunction<typeof uiEventBus.emit>;
  let dimSpy: jest.SpiedFunction<typeof RN.useWindowDimensions>;

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <LinguiProvider>{children}</LinguiProvider>
  );

  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
    mockUseQuery.mockReturnValue({
      data: MOCK_CATEGORIES_TREE,
      isLoading: false,
      isError: false,
      refetch: jest.fn(),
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

  function renderScreen(options?: { testInitialState?: ListingWizardState }) {
    return render(
      <CreateListingConnected
        testInitialState={options?.testInitialState}
        navigation={{ goBack: mockGoBack } as never}
        route={{ key: 'cl', name: 'CreateListing' } as never}
      />,
      { wrapper },
    );
  }

  it('hides bottom tabs on focus and shows on blur (cleanup)', () => {
    const { unmount } = renderScreen();
    expect(emitSpy).toHaveBeenCalledWith('ui:bottom-tabs:hide', undefined);
    unmount();
    expect(emitSpy).toHaveBeenCalledWith('ui:bottom-tabs:show', undefined);
  });

  it('does not advance from step 0 when draft invalid; shows toast', () => {
    renderScreen();
    expect(capturedProps?.stepIndex).toBe(0);
    expect((capturedProps?.ctaVm as { primaryDisabled?: boolean })?.primaryDisabled).toBe(true);
    act(() => {
      (capturedProps?.onPressPrimaryCta as () => void)();
    });
    expect(capturedProps?.stepIndex).toBe(0);
    expect(jest.mocked(showBriefHintToast)).toHaveBeenCalledTimes(1);
  });

  it('advances step on primary CTA until last step, then publish shows toast', () => {
    renderScreen({ testInitialState: makeValidStep0And1DraftState() });
    expect(capturedProps?.stepIndex).toBe(0);
    expect((capturedProps?.ctaVm as { primaryDisabled?: boolean })?.primaryDisabled).toBe(false);

    for (let i = 0; i < 6; i += 1) {
      act(() => {
        (capturedProps?.onPressPrimaryCta as () => void)();
      });
      expect(capturedProps?.stepIndex).toBe(i + 1);
    }

    expect(capturedProps?.stepIndex).toBe(6);
    act(() => {
      (capturedProps?.onPressPrimaryCta as () => void)();
    });
    expect(jest.mocked(showBriefHintToast)).toHaveBeenCalledTimes(1);
  });

  it('blocks viewability swipe away from step 0 until step 0 is valid', () => {
    renderScreen();
    act(() => {
      (capturedProps?.onViewableItemsChanged as (i: { viewableItems: { index: number | null }[] }) => void)({
        viewableItems: [{ index: 3 }],
      });
    });
    expect(capturedProps?.stepIndex).toBe(0);
  });

  it('does not advance from step 1 when address invalid; shows toast', () => {
    renderScreen({ testInitialState: makeValidStep0State() });
    act(() => {
      (capturedProps?.onPressPrimaryCta as () => void)();
    });
    expect(capturedProps?.stepIndex).toBe(1);
    expect((capturedProps?.ctaVm as { primaryDisabled?: boolean })?.primaryDisabled).toBe(true);
    act(() => {
      (capturedProps?.onPressPrimaryCta as () => void)();
    });
    expect(capturedProps?.stepIndex).toBe(1);
    expect(jest.mocked(showBriefHintToast)).toHaveBeenCalled();
  });

  it('does not advance from step 5 when price/flags invalid; CTA disabled', () => {
    renderScreen({ testInitialState: makeInvalidStep5State() });
    expect(capturedProps?.stepIndex).toBe(5);
    expect((capturedProps?.ctaVm as { primaryDisabled?: boolean })?.primaryDisabled).toBe(true);
    act(() => {
      (capturedProps?.onPressPrimaryCta as () => void)();
    });
    expect(capturedProps?.stepIndex).toBe(5);
  });

  it('blocks viewability swipe from step 1 to step 2 until step 1 is valid', () => {
    renderScreen({
      testInitialState: { ...makeValidStep0State(), stepIndex: 1 },
    });
    act(() => {
      (capturedProps?.onViewableItemsChanged as (i: { viewableItems: { index: number | null }[] }) => void)({
        viewableItems: [{ index: 2 }],
      });
    });
    expect(capturedProps?.stepIndex).toBe(1);
  });

  it('syncs step from viewability to first blocked step (guards)', () => {
    renderScreen({ testInitialState: makeValidStep0State() });
    act(() => {
      (capturedProps?.onViewableItemsChanged as (i: { viewableItems: { index: number | null }[] }) => void)({
        viewableItems: [{ index: 3 }],
      });
    });
    expect(capturedProps?.stepIndex).toBe(1);
  });

  it('header back goes back from step 0', () => {
    renderScreen();
    expect((capturedProps?.ctaVm as { showSecondary?: boolean })?.showSecondary).toBe(false);
    act(() => {
      (capturedProps?.onPressHeaderBack as () => void)();
    });
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('header back decrements step when not on first step', () => {
    renderScreen({ testInitialState: makeValidStep0State() });
    act(() => {
      (capturedProps?.onPressPrimaryCta as () => void)();
    });
    expect(capturedProps?.stepIndex).toBe(1);
    expect((capturedProps?.ctaVm as { showSecondary?: boolean })?.showSecondary).toBe(false);
    act(() => {
      (capturedProps?.onPressHeaderBack as () => void)();
    });
    expect(capturedProps?.stepIndex).toBe(0);
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('does not show footer back on step 1; only header goes to previous step', () => {
    renderScreen({ testInitialState: makeValidStep0State() });
    act(() => {
      (capturedProps?.onPressPrimaryCta as () => void)();
    });
    expect(capturedProps?.stepIndex).toBe(1);
    expect((capturedProps?.ctaVm as { showSecondary?: boolean })?.showSecondary).toBe(false);
    act(() => {
      (capturedProps?.onPressHeaderBack as () => void)();
    });
    expect(capturedProps?.stepIndex).toBe(0);
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('cancels scroll requestAnimationFrame on unmount', () => {
    const rafSpy = jest.spyOn(globalThis, 'requestAnimationFrame').mockReturnValue(42 as never);
    const cancelSpy = jest.spyOn(globalThis, 'cancelAnimationFrame');
    try {
      const { unmount } = renderScreen();
      unmount();
      expect(cancelSpy).toHaveBeenCalledWith(42);
    } finally {
      rafSpy.mockRestore();
      cancelSpy.mockRestore();
    }
  });

  it('onScrollToIndexFailed retries scrollToIndex after 120ms', () => {
    jest.useFakeTimers();
    const rafQueue: FrameRequestCallback[] = [];
    const rafSpy = jest.spyOn(globalThis, 'requestAnimationFrame').mockImplementation((cb: FrameRequestCallback) => {
      rafQueue.push(cb);
      return 0;
    });
    try {
      renderScreen();
      act(() => {
        while (rafQueue.length) {
          const cb = rafQueue.shift();
          cb?.(0);
        }
      });

      const scrollToIndex = jest.fn();
      const flatListRef = capturedProps?.flatListRef as React.MutableRefObject<{
        scrollToIndex: typeof scrollToIndex;
      } | null>;
      flatListRef.current = { scrollToIndex } as never;

      act(() => {
        (capturedProps?.onScrollToIndexFailed as (i: { index: number; averageItemLength: number }) => void)({
          index: 4,
          averageItemLength: 400,
        });
      });
      expect(scrollToIndex).not.toHaveBeenCalled();

      act(() => {
        jest.advanceTimersByTime(119);
      });
      expect(scrollToIndex).not.toHaveBeenCalled();

      act(() => {
        jest.advanceTimersByTime(1);
      });
      expect(scrollToIndex).toHaveBeenCalledTimes(1);
      expect(scrollToIndex).toHaveBeenCalledWith({ index: 4, animated: false });
    } finally {
      rafSpy.mockRestore();
      jest.useRealTimers();
    }
  });

  describe('hardware back (BackHandler)', () => {
    let backSpy: jest.SpiedFunction<typeof RN.BackHandler.addEventListener>;

    function latestHardwareHandler(): () => boolean {
      const calls = backSpy.mock.calls.filter((c) => c[0] === 'hardwareBackPress');
      const last = calls[calls.length - 1];
      if (!last) throw new Error('expected hardwareBackPress listener');
      return last[1] as () => boolean;
    }

    beforeEach(() => {
      backSpy = jest.spyOn(RN.BackHandler, 'addEventListener');
    });

    afterEach(() => {
      backSpy.mockRestore();
    });

    it('on step 0 invokes navigation.goBack and consumes event', () => {
      renderScreen();
      let consumed = false;
      act(() => {
        consumed = latestHardwareHandler()();
      });
      expect(consumed).toBe(true);
      expect(mockGoBack).toHaveBeenCalledTimes(1);
    });

    it('on step > 0 dispatches WIZARD_BACK and does not goBack', () => {
      renderScreen({ testInitialState: makeValidStep0State() });
      act(() => {
        (capturedProps?.onPressPrimaryCta as () => void)();
      });
      expect(capturedProps?.stepIndex).toBe(1);

      let consumed = false;
      act(() => {
        consumed = latestHardwareHandler()();
      });
      expect(consumed).toBe(true);
      expect(capturedProps?.stepIndex).toBe(0);
      expect(mockGoBack).not.toHaveBeenCalled();
    });
  });
});
