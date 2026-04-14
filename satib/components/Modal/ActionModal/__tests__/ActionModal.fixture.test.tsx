/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import fixtures from '../__fixtures__/ActionModal.fixture';

jest.mock('@/wrapper/Modal/wrapper.modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

describe('ActionModal fixtures', () => {
  it('exports expected fixture scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(
      expect.arrayContaining(['DeleteAccount', 'DeleteChat', 'BlockUser']),
    );
  });

  it('renders DeleteAccount fixture', () => {
    const DeleteAccount = fixtures.DeleteAccount as React.ComponentType;
    const { getByText } = render(<DeleteAccount />);
    expect(getByText('Удалить аккаунт?')).toBeTruthy();
    expect(getByText('Удалить навсегда')).toBeTruthy();
    expect(getByText('Отмена')).toBeTruthy();
  });
});
