/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { ChatsScreen } from './Chats.connected';

let capturedProps: any;

jest.mock('./Chats.screen', () => ({
  ChatsView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
}));

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

describe('Chats.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes localized title and list data', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <ChatsScreen />
      </LinguiProvider>
    );

    expect(capturedProps.title).toBe('Мои сообщения');
    expect(capturedProps.filterLabel).toBe('Все сообщения');
    expect(capturedProps.chats).toHaveLength(4);
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <ChatsScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });
});

