import React from 'react';
import { act, fireEvent } from '@testing-library/react-native';
import * as RN from 'react-native';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { uiEventBus } from '@/core/events';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { CreateListingConnected } from './CreateListing.connected';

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

jest.mock('@/components/Molecules/BriefHintToast/briefHintToast', () => ({
  showBriefHintToast: jest.fn(),
}));

const mockGoBack = jest.fn();

describe('CreateListing integration', () => {
  let emitSpy: jest.SpiedFunction<typeof uiEventBus.emit>;
  let dimSpy: jest.SpiedFunction<typeof RN.useWindowDimensions>;

  beforeEach(() => {
    jest.clearAllMocks();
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

  function renderTree() {
    return renderWithRestyle(
      <LinguiProvider>
        <CreateListingConnected
          navigation={{ goBack: mockGoBack } as never}
          route={{ key: 'cl', name: 'CreateListing' } as never}
        />
      </LinguiProvider>,
    );
  }

  it('mounts real CreateListingView with header, step 0, next CTA', () => {
    const { getByTestId } = renderTree();
    expect(getByTestId('listing-wizard-header-back')).toBeTruthy();
    expect(getByTestId('listing-wizard-header-title')).toBeTruthy();
    expect(getByTestId('listing-wizard-step-0')).toBeTruthy();
    expect(getByTestId('listing-wizard-cta-next')).toBeTruthy();
  });

  it('primary CTA advances wizard and changes header title', () => {
    const { getByTestId } = renderTree();
    const titleBefore = getByTestId('listing-wizard-header-title').props.children;
    act(() => {
      fireEvent.press(getByTestId('listing-wizard-cta-next'));
    });
    const titleAfter = getByTestId('listing-wizard-header-title').props.children;
    expect(titleAfter).not.toEqual(titleBefore);
  });

  it('emits bottom-tabs hide/show around lifecycle', () => {
    const { unmount } = renderTree();
    expect(emitSpy).toHaveBeenCalledWith('ui:bottom-tabs:hide', undefined);
    unmount();
    expect(emitSpy).toHaveBeenCalledWith('ui:bottom-tabs:show', undefined);
  });

  it('publish on last step triggers toast', () => {
    const { getByTestId } = renderTree();
    for (let i = 0; i < 6; i += 1) {
      act(() => {
        fireEvent.press(getByTestId('listing-wizard-cta-next'));
      });
    }
    expect(getByTestId('listing-wizard-cta-publish')).toBeTruthy();
    act(() => {
      fireEvent.press(getByTestId('listing-wizard-cta-publish'));
    });
    expect(jest.mocked(showBriefHintToast)).toHaveBeenCalledTimes(1);
  });
});
