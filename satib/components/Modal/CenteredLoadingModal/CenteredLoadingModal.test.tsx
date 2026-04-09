import React from 'react';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { CenteredLoadingModal } from './CenteredLoadingModal';

jest.mock('@/wrapper/Modal/wrapper.modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

describe('CenteredLoadingModal', () => {
  it('renders loading indicator with testIDPrefix', () => {
    const { getByTestId } = renderWithRestyle(
      <CenteredLoadingModal visible title="Сохраняем…" testIDPrefix="centered-loading" />,
    );

    expect(getByTestId('modal-wrapper-mock')).toBeTruthy();
    expect(getByTestId('centered-loading-loading')).toBeTruthy();
  });
});

