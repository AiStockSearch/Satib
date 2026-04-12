import React from 'react';
import { Keyboard } from 'react-native';
import { fireEvent } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { SearchableListModalScreen } from './SearchableListModal.screen';
import type { SearchableListModalScreenProps } from './SearchableListModal.types';

jest.mock('@/wrapper/Modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

function buildProps(overrides: Partial<SearchableListModalScreenProps> = {}): SearchableListModalScreenProps {
  return {
    visible: true,
    title: 'Выберите значение',
    closeLabel: 'Закрыть',
    showCloseButton: true,
    searchPlaceholder: 'Поиск...',
    submitLabel: 'Применить',
    searchEnabled: true,
    mode: 'multi',
    query: '',
    items: [
      { id: 'a', label: 'Элемент A' },
      { id: 'b', label: 'Элемент B' },
    ],
    selectedIds: [],
    loading: false,
    errorText: null,
    hasMore: false,
    onClose: jest.fn(),
    onSearchChange: jest.fn(),
    onToggleItem: jest.fn(),
    onSubmit: jest.fn(),
    onLoadMore: jest.fn(),
    onRetry: jest.fn(),
    optionTestIDPrefix: 'option',
    closeButtonTestID: 'close-button',
    submitButtonTestID: 'submit-button',
    searchInputTestID: 'search-input',
    multiSelectedSectionTitle: 'Выбрано',
    multiUnselectedSectionTitle: 'Не выбрано',
    ...overrides,
  };
}

describe('SearchableListModalScreen focus behavior', () => {
  it('dismisses keyboard when selecting item while search is focused', () => {
    const dismissSpy = jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => undefined);
    const onToggleItem = jest.fn();
    const props = buildProps({ onToggleItem });
    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <SearchableListModalScreen {...props} />
      </LinguiProvider>,
    );

    fireEvent(getByTestId('search-input'), 'focus');
    fireEvent.press(getByTestId('option-a'));

    expect(dismissSpy).toHaveBeenCalled();
    expect(onToggleItem).toHaveBeenCalledWith('a');
    dismissSpy.mockRestore();
  });

  it('dismisses keyboard when pressing submit while search is focused', () => {
    const dismissSpy = jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => undefined);
    const onSubmit = jest.fn();
    const props = buildProps({ onSubmit });
    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <SearchableListModalScreen {...props} />
      </LinguiProvider>,
    );

    fireEvent(getByTestId('search-input'), 'focus');
    fireEvent.press(getByTestId('submit-button'));

    expect(dismissSpy).toHaveBeenCalled();
    expect(onSubmit).toHaveBeenCalledTimes(1);
    dismissSpy.mockRestore();
  });
});
