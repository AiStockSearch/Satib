/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';
import * as RN from 'react-native';

import { uiEventBus } from '@/core/events';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { CreateListingConnected } from './CreateListing.connected';

let capturedProps: Record<string, unknown> | undefined;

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

  function renderScreen() {
    return render(
      <CreateListingConnected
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

  it('advances step on primary CTA until last step, then publish shows toast', () => {
    renderScreen();
    expect(capturedProps?.stepIndex).toBe(0);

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

  it('syncs step from viewability (WIZARD_GO_STEP)', () => {
    renderScreen();
    act(() => {
      (capturedProps?.onViewableItemsChanged as (i: { viewableItems: { index: number | null }[] }) => void)({
        viewableItems: [{ index: 3 }],
      });
    });
    expect(capturedProps?.stepIndex).toBe(3);
  });

  it('header back goes back from step 0', () => {
    renderScreen();
    expect(capturedProps?.showSecondaryCta).toBe(false);
    act(() => {
      (capturedProps?.onPressHeaderBack as () => void)();
    });
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('header back decrements step when not on first step', () => {
    renderScreen();
    act(() => {
      (capturedProps?.onPressPrimaryCta as () => void)();
    });
    expect(capturedProps?.stepIndex).toBe(1);
    expect(capturedProps?.showSecondaryCta).toBe(true);
    act(() => {
      (capturedProps?.onPressHeaderBack as () => void)();
    });
    expect(capturedProps?.stepIndex).toBe(0);
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('footer secondary CTA dispatches WIZARD_BACK', () => {
    renderScreen();
    act(() => {
      (capturedProps?.onPressPrimaryCta as () => void)();
    });
    expect(capturedProps?.stepIndex).toBe(1);
    act(() => {
      (capturedProps?.onPressSecondaryCta as () => void)();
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
      renderScreen();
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
