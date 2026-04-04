import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { askFixtureChatLabels, askFixturePreviewWithMessages } from './ListingDetailsAskSection.fixture';
import { ListingDetailsAskChatPreviewPanel } from './ListingDetailsAskChatPreviewPanel';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

describe('ListingDetailsAskChatPreviewPanel', () => {
  it('renders messages and open chat CTA', () => {
    const onOpen = jest.fn();
    const { getByTestId, getByText } = renderWithRestyle(
      <ListingDetailsAskChatPreviewPanel
        preview={askFixturePreviewWithMessages}
        askChatPreviewLabels={askFixtureChatLabels}
        existingChatEmptyPreview='Пусто'
        openExistingChatLabel='Открыть чат'
        onPressOpenExistingChat={onOpen}
      />
    );
    expect(getByText('Здравствуйте! Актуально?')).toBeTruthy();
    expect(getByText('Да, заходите.')).toBeTruthy();
    fireEvent.press(getByTestId('listing-ask-existing-chat-open'));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it('shows empty copy when there are no messages', () => {
    const { getByText } = renderWithRestyle(
      <ListingDetailsAskChatPreviewPanel
        preview={{
          chatId: 'x',
          viewerIsSeller: false,
          lines: [],
          isLoading: false,
        }}
        askChatPreviewLabels={askFixtureChatLabels}
        existingChatEmptyPreview='Нет сообщений'
        openExistingChatLabel='Открыть'
        onPressOpenExistingChat={() => undefined}
      />
    );
    expect(getByText('Нет сообщений')).toBeTruthy();
  });
});
