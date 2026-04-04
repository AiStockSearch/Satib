import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { askFixtureChatLabels, askFixturePreviewWithMessages } from './ListingDetailsAskSection.fixture';
import { ListingDetailsAskSection } from './ListingDetailsAskSection';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

const baseProps = {
  questionTitle: 'Спросите у продавца',
  existingChatSectionTitle: 'Переписка',
  openExistingChatLabel: 'Открыть чат',
  onPressOpenExistingChat: jest.fn(),
  askChatPreviewLabels: askFixtureChatLabels,
  inputPlaceholder: 'Привет',
  existingChatEmptyPreview: 'Пусто',
  leaveReviewLabel: 'Отзыв',
  quickQuestions: [] as string[],
  onSubmitQuestion: jest.fn(),
  listingMetaLine: 'Мета',
  onPressLeaveReview: jest.fn(),
};

describe('ListingDetailsAskSection', () => {
  it('shows compose when existingChatPreview is null', () => {
    const { getByTestId, getByText } = renderWithRestyle(
      <ListingDetailsAskSection {...baseProps} existingChatPreview={null} quickQuestions={['Чип']} />
    );
    expect(getByText('Спросите у продавца')).toBeTruthy();
    expect(getByTestId('listing-ask-seller-input')).toBeTruthy();
  });

  it('shows preview title and open chat when preview is set', () => {
    const onOpen = jest.fn();
    const { getByTestId, getByText } = renderWithRestyle(
      <ListingDetailsAskSection
        {...baseProps}
        existingChatPreview={askFixturePreviewWithMessages}
        onPressOpenExistingChat={onOpen}
      />
    );
    expect(getByText('Переписка')).toBeTruthy();
    fireEvent.press(getByTestId('listing-ask-existing-chat-open'));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});
