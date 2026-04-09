import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { CenteredErrorModal } from './CenteredErrorModal';

jest.mock('@/wrapper/Modal/wrapper.modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

describe('CenteredErrorModal', () => {
  it('does not render content when visible=false', () => {
    const { queryByTestId } = renderWithRestyle(
      <CenteredErrorModal visible={false} title="Ошибка" onClose={() => {}} testIDPrefix="centered-error" />,
    );

    expect(queryByTestId('modal-wrapper-mock')).toBeNull();
    expect(queryByTestId('centered-error-retry')).toBeNull();
  });

  it('renders retry button and calls onRetry', () => {
    const onRetry = jest.fn();

    const { getByTestId } = renderWithRestyle(
      <CenteredErrorModal
        visible
        title="Ошибка"
        description="Не удалось сохранить"
        retryLabel="Повторить"
        onRetry={onRetry}
        onClose={() => {}}
        testIDPrefix="centered-error"
      />,
    );

    fireEvent.press(getByTestId('centered-error-retry'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('does not render retry button when onRetry is not provided', () => {
    const { queryByTestId } = renderWithRestyle(
      <CenteredErrorModal visible title="Ошибка" description="Не удалось сохранить" onClose={() => {}} testIDPrefix="centered-error" />,
    );

    expect(queryByTestId('centered-error-retry')).toBeNull();
  });
});

