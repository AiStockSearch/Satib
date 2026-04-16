/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import { FaqView } from '../Faq.screen';
import type { FaqSection } from '../types';

const mockUseColorScheme = jest.fn();

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => mockUseColorScheme(),
}));

jest.mock('@/wrapper/AppHeader', () => ({
  AppHeader: () => null,
}));

jest.mock('@/components/Organisms/LegalFooter', () => ({
  LegalFooter: () => null,
}));

const sections: FaqSection[] = [
  {
    id: 'my-profile',
    title: 'Мой профиль',
    mode: 'grouped',
    groupItems: [
      {
        id: 'my-profile-edit-message',
        question: 'Как изменить или удалить сообщение на Satib?',
        answer: 'Откройте диалог и выберите действие в меню.',
      },
      {
        id: 'my-chat-password',
        question: 'Как изменить пароль для чата?',
        answer: 'Перейдите в настройки и обновите пароль.',
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Приватность',
    mode: 'flat',
    items: [
      {
        id: 'privacy-data',
        question: 'Как управлять персональными данными?',
        answer: 'Откройте раздел приватности.',
      },
    ],
  },
];

const copy = {
  headerTitle: 'Вопрос-ответ',
  heroTitle: 'Нужна помощь?',
  heroSubtitle: 'Все ответы уже тут',
  emptyStateText: 'Ничего не найдено',
  searchPlaceholder: 'Поиск...',
  searchSubmitLabel: 'Найти',
  supportTitle: 'Не нашли ответ?',
  supportDescription: 'Обратитесь в поддержку.',
};

describe('Faq.screen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseColorScheme.mockReturnValue('light');
  });

  it('wires submit, toggle and support callbacks', () => {
    const onChangeSearchQuery = jest.fn();
    const onSubmitSearch = jest.fn();
    const onToggleSection = jest.fn();
    const onToggleGroupedItem = jest.fn();
    const onPressSupportCta = jest.fn();
    const onPressBack = jest.fn();

    const { getByTestId, queryByTestId } = render(
      <LinguiProvider>
        <AppRestyleProvider forcedScheme='light'>
          <FaqView
            copy={copy}
            searchQuery=''
            sections={sections}
            expandedSectionId='privacy'
            expandedGroupedItemId={null}
            onChangeSearchQuery={onChangeSearchQuery}
            onSubmitSearch={onSubmitSearch}
            onToggleSection={onToggleSection}
            onToggleGroupedItem={onToggleGroupedItem}
            onPressSupportCta={onPressSupportCta}
            onPressBack={onPressBack}
          />
        </AppRestyleProvider>
      </LinguiProvider>
    );

    fireEvent.changeText(getByTestId('faq-search-input.input'), 'профиль');
    expect(onChangeSearchQuery).toHaveBeenCalledWith('профиль');

    fireEvent.press(getByTestId('faq-search-submit'));
    expect(onSubmitSearch).toHaveBeenCalledTimes(1);

    fireEvent.press(getByTestId('faq-toggle-privacy-data'));
    expect(onToggleGroupedItem).toHaveBeenCalledWith('privacy-data');

    fireEvent.press(getByTestId('faq-section-toggle-my-profile'));
    expect(onToggleSection).toHaveBeenCalledWith('my-profile');

    expect(queryByTestId('faq-group-answer-my-profile-edit-message')).toBeNull();

    fireEvent.press(getByTestId('help-support-cta'));
    expect(onPressSupportCta).toHaveBeenCalledTimes(1);
  });

  it('renders grouped items and calls grouped toggle handler', () => {
    const onToggleGroupedItem = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <AppRestyleProvider forcedScheme='light'>
          <FaqView
            copy={copy}
            searchQuery=''
            sections={sections}
            expandedSectionId='my-profile'
            expandedGroupedItemId={null}
            onChangeSearchQuery={jest.fn()}
            onSubmitSearch={jest.fn()}
            onToggleSection={jest.fn()}
            onToggleGroupedItem={onToggleGroupedItem}
            onPressSupportCta={jest.fn()}
            onPressBack={jest.fn()}
          />
        </AppRestyleProvider>
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('faq-group-toggle-my-profile-edit-message'));
    expect(onToggleGroupedItem).toHaveBeenCalledWith('my-profile-edit-message');
  });

  it('shows flat answer only for expanded item', () => {
    const onToggleGroupedItem = jest.fn();

    const { queryByTestId, rerender } = render(
      <LinguiProvider>
        <AppRestyleProvider forcedScheme='light'>
          <FaqView
            copy={copy}
            searchQuery=''
            sections={sections}
            expandedSectionId='privacy'
            expandedGroupedItemId={null}
            onChangeSearchQuery={jest.fn()}
            onSubmitSearch={jest.fn()}
            onToggleSection={jest.fn()}
            onToggleGroupedItem={onToggleGroupedItem}
            onPressSupportCta={jest.fn()}
            onPressBack={jest.fn()}
          />
        </AppRestyleProvider>
      </LinguiProvider>
    );

    expect(queryByTestId('faq-answer-privacy-data')).toBeNull();

    rerender(
      <LinguiProvider>
        <AppRestyleProvider forcedScheme='light'>
          <FaqView
            copy={copy}
            searchQuery=''
            sections={sections}
            expandedSectionId='privacy'
            expandedGroupedItemId='privacy-data'
            onChangeSearchQuery={jest.fn()}
            onSubmitSearch={jest.fn()}
            onToggleSection={jest.fn()}
            onToggleGroupedItem={onToggleGroupedItem}
            onPressSupportCta={jest.fn()}
            onPressBack={jest.fn()}
          />
        </AppRestyleProvider>
      </LinguiProvider>
    );

    expect(queryByTestId('faq-answer-privacy-data')).toBeTruthy();
  });
});
