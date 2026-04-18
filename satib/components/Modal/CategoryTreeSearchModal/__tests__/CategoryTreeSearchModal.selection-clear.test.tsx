/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import { CategoryTreeSearchModalScreen } from '../CategoryTreeSearchModal.screen';

const baseProps = {
  visible: true,
  onDismissModal: jest.fn(),
  title: 'Title',
  closeLabel: 'Close',
  searchPlaceholder: 'Search',
  query: '',
  rows: [],
  loading: false,
  onHeaderClose: jest.fn(),
  onSearchChange: jest.fn(),
  onItemPress: jest.fn(),
  optionTestIDPrefix: 'category-tree-modal-test',
  headerTestIDPrefix: 'category-tree-modal-test',
  searchInputTestID: 'category-tree-modal-test-search',
};

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <AppRestyleProvider forcedScheme='light'>
      <LinguiProvider>{ui}</LinguiProvider>
    </AppRestyleProvider>,
  );
}

describe('CategoryTreeSearchModalScreen selection clear', () => {
  it('does not render clear control without onSelectionClear', () => {
    renderWithProviders(<CategoryTreeSearchModalScreen {...baseProps} />);

    expect(screen.queryByTestId('category-tree-modal-test-selection-clear')).toBeNull();
  });

  it('invokes onSelectionClear when the footer control is pressed', () => {
    const onSelectionClear = jest.fn();

    renderWithProviders(
      <CategoryTreeSearchModalScreen
        {...baseProps}
        onSelectionClear={onSelectionClear}
        selectionClearLabel='Снять выбор'
      />,
    );

    fireEvent.press(screen.getByTestId('category-tree-modal-test-selection-clear'));

    expect(onSelectionClear).toHaveBeenCalledTimes(1);
  });

  it('renders selection clear inside list footer when rows are present', () => {
    const onSelectionClear = jest.fn();

    renderWithProviders(
      <CategoryTreeSearchModalScreen
        {...baseProps}
        rows={[{ id: 'a', label: 'Alpha', showChevron: false }]}
        onSelectionClear={onSelectionClear}
        selectionClearLabel='Снять выбор'
      />,
    );

    fireEvent.press(screen.getByTestId('category-tree-modal-test-selection-clear'));

    expect(onSelectionClear).toHaveBeenCalledTimes(1);
  });
});
