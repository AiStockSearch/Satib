/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import fixtures from './SortingModal.fixture';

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

describe('SortingModal fixtures', () => {
  it('exports expected fixture scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(
      expect.arrayContaining([
        'Default',
        'Hidden',
        'CustomOptions',
        'SingleOption',
        'CustomTitleAndClose',
        'WithOptionIcon',
      ]),
    );
  });

  it('renders CustomOptions fixture', () => {
    const CustomOptions = fixtures.CustomOptions as React.ComponentType;
    const { getByText } = render(
      <LinguiProvider>
        <CustomOptions />
      </LinguiProvider>,
    );

    expect(getByText('Сначала дешевле')).toBeTruthy();
    expect(getByText('Сначала дороже')).toBeTruthy();
  });
});
