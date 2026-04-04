/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import fixtures from './StatusModal.fixture';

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

describe('StatusModal fixtures', () => {
  it('exports expected fixture scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(
      expect.arrayContaining([
        'ConfirmEmail',
        'RequisitesUpdated',
        'NotificationsEnabled',
        'UserBlocked',
        'ErrorDuplicateReview',
        'CautionModeration',
      ]),
    );
  });

  it('renders ConfirmEmail fixture', () => {
    const ConfirmEmail = fixtures.ConfirmEmail as React.ComponentType;
    const { getByText } = renderWithRestyle(<ConfirmEmail />);
    expect(getByText('Подтвердите свою почту!')).toBeTruthy();
    expect(getByText('Готово')).toBeTruthy();
  });
});
