/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import fixtures from './ActivePromotionsModal.fixture';

jest.mock('@/wrapper/Modal/wrapper.modal', () => {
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

describe('ActivePromotionsModal fixtures', () => {
  it('exports expected fixture scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(
      expect.arrayContaining(['FullList', 'ShortList', 'EmptyList']),
    );
  });

  it('renders FullList fixture', () => {
    const FullList = fixtures.FullList as React.ComponentType;
    const { getByText } = render(<FullList />);
    expect(getByText('Активные продвижения')).toBeTruthy();
    expect(getByText('Поднятие в топ')).toBeTruthy();
  });
});
