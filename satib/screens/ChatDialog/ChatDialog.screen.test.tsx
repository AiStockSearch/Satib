/// <reference types="jest" />

import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { ChatDialogView } from './ChatDialog.screen';
import type { ChatDialogMessageModel } from './ChatDialog.types';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

jest.mock('@/components/AppHeader', () => {
  const React = require('react');
  const { View, Pressable, Text } = require('react-native');
  return {
    AppHeader: ({
      title,
      canGoBack,
      onPressBack,
    }: {
      title: string;
      canGoBack?: boolean;
      onPressBack?: () => void;
    }) => (
      <View testID='chat-dialog-mock-header'>
        {canGoBack ? (
          <Pressable accessibilityRole='button' accessibilityLabel='Назад' onPress={onPressBack}>
            <Text>back</Text>
          </Pressable>
        ) : null}
        <Text>{title}</Text>
      </View>
    ),
  };
});

const messages: ChatDialogMessageModel[] = [
  { id: '1', text: 'Привет', timeText: '10:00', isMine: false },
];

describe('ChatDialogView', () => {
  it('renders title and first message bubble', () => {
    const { getByText } = render(
      <LinguiProvider>
        <ChatDialogView
          screenBg='#DCEAF5'
          title='Сделка #1'
          messages={messages}
          onPressBack={() => undefined}
        />
      </LinguiProvider>
    );

    expect(getByText('Сделка #1')).toBeTruthy();
    expect(getByText('Привет')).toBeTruthy();
  });

  it('invokes onPressBack from header', () => {
    const onPressBack = jest.fn();

    const { getByLabelText } = render(
      <LinguiProvider>
        <ChatDialogView
          screenBg='#DCEAF5'
          title='Чат'
          messages={messages}
          onPressBack={onPressBack}
        />
      </LinguiProvider>
    );

    fireEvent.press(getByLabelText('Назад'));
    expect(onPressBack).toHaveBeenCalledTimes(1);
  });

  it('exposes stable testIDs on input bar actions', () => {
    const { getByTestId } = render(
      <LinguiProvider>
        <ChatDialogView
          screenBg='#DCEAF5'
          title='Чат'
          messages={messages}
          onPressBack={() => undefined}
        />
      </LinguiProvider>
    );

    expect(getByTestId('chat-attach-image')).toBeTruthy();
    expect(getByTestId('chat-send')).toBeTruthy();
  });
});
