/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { APP_ROUTER } from '@/constants/ROUTER';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { HelpScreen } from '../Help.connected';

let capturedProps: any;

jest.mock('../Help.screen', () => ({
  HelpView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();
const mockParentNavigate = jest.fn();
const mockGetParent = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: mockNavigate,
    getParent: mockGetParent,
  }),
}));

describe('Help.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
    mockGetParent.mockReturnValue({ navigate: mockParentNavigate });
  });

  it('routes both CTAs to placeholder targets', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <HelpScreen />
      </LinguiProvider>
    );

    capturedProps.onPressSupport();
    expect(mockParentNavigate).toHaveBeenCalledWith(APP_ROUTER.Menu, {
      screen: APP_ROUTER.Placeholder,
      params: { feature: 'support', title: 'Служба поддержки' },
    });

    capturedProps.onPressFaq();
    expect(mockParentNavigate).toHaveBeenCalledWith(APP_ROUTER.Menu, {
      screen: APP_ROUTER.Placeholder,
      params: { feature: 'help', title: 'Вопрос-ответ' },
    });
  });

  it('falls back to chats when parent navigation is unavailable', () => {
    mockCanGoBack.mockReturnValue(true);
    mockGetParent.mockReturnValue(undefined);

    render(
      <LinguiProvider>
        <HelpScreen />
      </LinguiProvider>
    );

    capturedProps.onPressSupport();

    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Chats);
    expect(mockParentNavigate).not.toHaveBeenCalled();
  });

  it('navigates to chats on back press when cannot go back', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <HelpScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();

    expect(mockGoBack).not.toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Chats);
  });
});
