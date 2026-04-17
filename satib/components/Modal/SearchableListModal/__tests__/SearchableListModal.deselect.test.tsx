/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { SearchableListModalConnected } from '../SearchableListModal.connected';

jest.mock('@/wrapper/Modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

const items = [
  { id: 'a', label: 'Option A' },
  { id: 'b', label: 'Option B' },
];

describe('SearchableListModalConnected single-select deselect', () => {
  it('clears selection when tapping the selected row with singleSelectionAllowDeselect', () => {
    const onClose = jest.fn();
    const onSubmitSelection = jest.fn();
    const onChangeSelection = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <SearchableListModalConnected
          visible
          onClose={onClose}
          mode="single"
          singleSelectionAllowDeselect
          items={items}
          selectedIds={['a']}
          searchEnabled={false}
          onChangeSelection={onChangeSelection}
          onSubmitSelection={onSubmitSelection}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('searchable-list-modal-option-a'));

    expect(onChangeSelection).toHaveBeenCalledWith([]);
    expect(onSubmitSelection).toHaveBeenCalledWith({ selectedIds: [], query: '' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('re-submits the same id when singleSelectionAllowDeselect is off', () => {
    const onClose = jest.fn();
    const onSubmitSelection = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <SearchableListModalConnected
          visible
          onClose={onClose}
          mode="single"
          items={items}
          selectedIds={['a']}
          searchEnabled={false}
          onSubmitSelection={onSubmitSelection}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('searchable-list-modal-option-a'));

    expect(onSubmitSelection).toHaveBeenCalledWith({ selectedIds: ['a'], query: '' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('first tap still selects when list was empty', () => {
    const onClose = jest.fn();
    const onSubmitSelection = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <SearchableListModalConnected
          visible
          onClose={onClose}
          mode="single"
          singleSelectionAllowDeselect
          items={items}
          selectedIds={[]}
          searchEnabled={false}
          onSubmitSelection={onSubmitSelection}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('searchable-list-modal-option-a'));

    expect(onSubmitSelection).toHaveBeenCalledWith({ selectedIds: ['a'], query: '' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
