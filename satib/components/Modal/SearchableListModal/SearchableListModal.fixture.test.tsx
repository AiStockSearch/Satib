/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import fixtures from './SearchableListModal.fixture';

jest.mock('@/wrapper/Modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

describe('SearchableListModal fixtures', () => {
  it('exports expected fixture scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(
      expect.arrayContaining([
        'LocalDefault',
        'LocalEmpty',
        'RemoteLoading',
        'RemoteError',
        'RemoteLongList',
        'RemoteLongListKeyboard',
        'MultiSelect',
        'SingleSelectWithPreselected',
        'SearchDisabled',
      ]),
    );
  });

  it('renders LocalDefault fixture options', () => {
    const LocalDefault = fixtures.LocalDefault as React.ComponentType;
    const { getByText } = render(
      <LinguiProvider>
        <LocalDefault />
      </LinguiProvider>,
    );

    expect(getByText('Apple (iPhone)')).toBeTruthy();
    expect(getByText('Xiaomi')).toBeTruthy();
  });

  it('renders RemoteLongListKeyboard fixture with searchable input', () => {
    const RemoteLongListKeyboard = fixtures.RemoteLongListKeyboard as React.ComponentType;
    const { getByTestId } = render(
      <LinguiProvider>
        <RemoteLongListKeyboard />
      </LinguiProvider>,
    );

    expect(getByTestId('searchable-list-modal-search-input')).toBeTruthy();
  });

  it('renders grouped labels in MultiSelect fixture', () => {
    const MultiSelect = fixtures.MultiSelect as React.ComponentType;
    const { getByText } = render(
      <LinguiProvider>
        <MultiSelect />
      </LinguiProvider>,
    );

    expect(getByText('Выбрано')).toBeTruthy();
    expect(getByText('Не выбрано')).toBeTruthy();
  });
});
