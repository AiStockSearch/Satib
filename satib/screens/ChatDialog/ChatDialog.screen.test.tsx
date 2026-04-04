/// <reference types="jest" />

import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { ChatDialogView } from './ChatDialog.screen';
import type { ChatDialogMessageModel } from './ChatDialog.types';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

jest.mock('@/wrapper/AppHeader', () => {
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

function renderChat(ui: React.ReactElement) {
  return renderWithRestyle(<LinguiProvider>{ui}</LinguiProvider>);
}

describe('ChatDialogView', () => {
  it('renders title and first message bubble', () => {
    const { getByText } = renderChat(
      <ChatDialogView
        screenBg='transparent'
        title='Сделка #1'
        messages={messages}
        draftMessage=''
        onPressBack={() => undefined}
        onPressMenu={() => undefined}
        onChangeDraftMessage={() => undefined}
        onPressSend={() => undefined}
      />,
    );

    expect(getByText('Сделка #1')).toBeTruthy();
    expect(getByText('Привет')).toBeTruthy();
  });

  it('invokes onPressBack from header', () => {
    const onPressBack = jest.fn();

    const { getByLabelText } = renderChat(
      <ChatDialogView
        screenBg='transparent'
        title='Чат'
        messages={messages}
        draftMessage=''
        onPressBack={onPressBack}
        onPressMenu={() => undefined}
        onChangeDraftMessage={() => undefined}
        onPressSend={() => undefined}
      />,
    );

    fireEvent.press(getByLabelText('Назад'));
    expect(onPressBack).toHaveBeenCalledTimes(1);
  });

  it('exposes stable testIDs on input bar actions', () => {
    const { getByTestId } = renderChat(
      <ChatDialogView
        screenBg='transparent'
        title='Чат'
        messages={messages}
        draftMessage=''
        onPressBack={() => undefined}
        onPressMenu={() => undefined}
        onChangeDraftMessage={() => undefined}
        onPressSend={() => undefined}
      />,
    );

    expect(getByTestId('chat-attach-image')).toBeTruthy();
    expect(getByTestId('chat-send')).toBeTruthy();
  });

  it('disables attachment buttons by default (CH-M13)', () => {
    const { getByTestId } = renderChat(
      <ChatDialogView
        screenBg='transparent'
        title='Чат'
        messages={messages}
        draftMessage=''
        onPressBack={() => undefined}
        onPressMenu={() => undefined}
        onChangeDraftMessage={() => undefined}
        onPressSend={() => undefined}
      />,
    );

    expect(getByTestId('chat-attach-image').props.accessibilityState?.disabled).toBe(true);
    expect(getByTestId('chat-attach-file').props.accessibilityState?.disabled).toBe(true);
  });

  it('enables attachment buttons when attachmentActionsEnabled', () => {
    const { getByTestId } = renderChat(
      <ChatDialogView
        screenBg='transparent'
        title='Чат'
        messages={messages}
        attachmentActionsEnabled
        draftMessage=''
        onPressBack={() => undefined}
        onPressMenu={() => undefined}
        onChangeDraftMessage={() => undefined}
        onPressSend={() => undefined}
      />,
    );

    expect(getByTestId('chat-attach-image').props.accessibilityState?.disabled).toBe(false);
  });
});
