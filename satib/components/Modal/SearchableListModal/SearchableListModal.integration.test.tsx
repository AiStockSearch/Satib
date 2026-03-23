/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { SearchableListModalConnected } from './SearchableListModal.connected';

jest.mock('@/wrapper/Modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

const items = [
  { id: 'apple', label: 'Apple (iPhone)', keywords: ['iphone'] },
  { id: 'xiaomi', label: 'Xiaomi', keywords: ['android'] },
  { id: 'disabled', label: 'Disabled', disabled: true },
];

describe('SearchableListModalConnected integration', () => {
  it('single-select closes and emits selection', () => {
    const onClose = jest.fn();
    const onChangeSelection = jest.fn();
    const onSubmitSelection = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <SearchableListModalConnected
          visible
          onClose={onClose}
          items={items}
          onChangeSelection={onChangeSelection}
          onSubmitSelection={onSubmitSelection}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('searchable-list-modal-option-apple'));

    expect(onChangeSelection).toHaveBeenCalledWith(['apple']);
    expect(onSubmitSelection).toHaveBeenCalledWith({ selectedIds: ['apple'], query: '' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('multi-select toggles without auto-close and submits on button', () => {
    const onClose = jest.fn();
    const onChangeSelection = jest.fn();
    const onSubmitSelection = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <SearchableListModalConnected
          visible
          onClose={onClose}
          mode="multi"
          items={items}
          onChangeSelection={onChangeSelection}
          onSubmitSelection={onSubmitSelection}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('searchable-list-modal-option-apple'));
    expect(onClose).not.toHaveBeenCalled();
    expect(onChangeSelection).toHaveBeenCalledWith(['apple']);

    fireEvent.press(getByTestId('searchable-list-modal-submit-button'));
    expect(onSubmitSelection).toHaveBeenCalledWith({ selectedIds: ['apple'], query: '' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('local filtering updates by query and shows empty state', () => {
    const { getByTestId, queryByTestId, getByText } = render(
      <LinguiProvider>
        <SearchableListModalConnected visible onClose={() => {}} items={items} />
      </LinguiProvider>,
    );

    expect(queryByTestId('searchable-list-modal-option-apple')).not.toBeNull();
    fireEvent.changeText(getByTestId('searchable-list-modal-search-input'), 'zzz');
    expect(getByText('Ничего не найдено')).toBeTruthy();
  });

  it('remote callbacks are wired: search/load-more/retry', () => {
    const onSearchChange = jest.fn();
    const onLoadMore = jest.fn();
    const onRetry = jest.fn();

    const { getByTestId, rerender } = render(
      <LinguiProvider>
        <SearchableListModalConnected
          visible
          onClose={() => {}}
          items={[{ id: '1', label: 'One' }]}
          hasMore
          onLoadMore={onLoadMore}
          onSearchChange={onSearchChange}
        />
      </LinguiProvider>,
    );

    fireEvent.changeText(getByTestId('searchable-list-modal-search-input'), 'new');
    fireEvent(getByTestId('searchable-list-modal-list'), 'onEndReached');
    expect(onSearchChange).toHaveBeenCalledWith('new');
    expect(onLoadMore).toHaveBeenCalledTimes(1);

    rerender(
      <LinguiProvider>
        <SearchableListModalConnected
          visible
          onClose={() => {}}
          items={[]}
          errorText="Ошибка загрузки"
          onRetry={onRetry}
          onSearchChange={onSearchChange}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('searchable-list-modal-retry'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('disabled item does not emit selection', () => {
    const onChangeSelection = jest.fn();
    const onSubmitSelection = jest.fn();
    const { getByTestId } = render(
      <LinguiProvider>
        <SearchableListModalConnected
          visible
          onClose={() => {}}
          items={items}
          onChangeSelection={onChangeSelection}
          onSubmitSelection={onSubmitSelection}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('searchable-list-modal-option-disabled'));
    expect(onChangeSelection).not.toHaveBeenCalled();
    expect(onSubmitSelection).not.toHaveBeenCalled();
  });

  it('multi-submit uses latest selection even when selectedIds is controlled and not yet rerendered', () => {
    const onClose = jest.fn();
    const onChangeSelection = jest.fn();
    const onSubmitSelection = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <SearchableListModalConnected
          visible
          onClose={onClose}
          mode="multi"
          items={items}
          selectedIds={[]}
          onChangeSelection={onChangeSelection}
          onSubmitSelection={onSubmitSelection}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('searchable-list-modal-option-apple'));
    fireEvent.press(getByTestId('searchable-list-modal-submit-button'));

    expect(onChangeSelection).toHaveBeenCalledWith(['apple']);
    expect(onSubmitSelection).toHaveBeenCalledWith({ selectedIds: ['apple'], query: '' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('submit uses latest query even in controlled search mode before rerender', () => {
    const onClose = jest.fn();
    const onSearchChange = jest.fn();
    const onSubmitSelection = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <SearchableListModalConnected
          visible
          onClose={onClose}
          mode="multi"
          items={items}
          selectedIds={['apple']}
          searchValue=""
          onSearchChange={onSearchChange}
          onSubmitSelection={onSubmitSelection}
        />
      </LinguiProvider>,
    );

    fireEvent.changeText(getByTestId('searchable-list-modal-search-input'), 'pro');
    fireEvent.press(getByTestId('searchable-list-modal-submit-button'));

    expect(onSearchChange).toHaveBeenCalledWith('pro');
    expect(onSubmitSelection).toHaveBeenCalledWith({ selectedIds: ['apple'], query: 'pro' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
