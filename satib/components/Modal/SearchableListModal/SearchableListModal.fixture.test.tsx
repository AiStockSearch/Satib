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
});
