/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { PublishListingProgressModalScreen } from './PublishListingProgressModal.screen';

jest.mock('@/wrapper/Modal/wrapper.modal', () => {
  const React = require('react');
  const { Pressable, View } = require('react-native');
  return {
    ModalWrapper: ({
      visible,
      children,
      onClose,
      bottomSheet,
    }: {
      visible: boolean;
      children: React.ReactNode;
      onClose?: () => void;
      bottomSheet?: boolean;
    }) =>
      visible
        ? React.createElement(
            View,
            { testID: bottomSheet ? 'modal-wrapper-bottom-sheet' : 'modal-wrapper-mock' },
            React.createElement(
              Pressable,
              { testID: 'modal-backdrop', onPress: onClose, accessibilityRole: 'button' },
              null,
            ),
            children,
          )
        : null,
  };
});

describe('PublishListingProgressModalScreen', () => {
  it('renders confirm mode and handles yes/no actions', () => {
    const onConfirmYes = jest.fn();
    const onConfirmNo = jest.fn();

    const { getByTestId, getByText } = renderWithRestyle(
      <PublishListingProgressModalScreen
        visible
        mode="confirm"
        confirmTitle="Publish listing?"
        confirmDescription="This action will send your listing to moderation."
        yesLabel="Yes, publish"
        noLabel="Cancel"
        runTitle="Publishing..."
        entries={[]}
        errorSummary={null}
        showRunFooter={false}
        retryEnabled={false}
        closeLabel="Close"
        retryLabel="Retry"
        publishRunDismissDisabled={false}
        onConfirmYes={onConfirmYes}
        onConfirmNo={onConfirmNo}
        onCloseRun={onConfirmNo}
        onRetryRun={jest.fn()}
        testIDPrefix="publish-progress"
      />,
    );

    expect(getByTestId('modal-wrapper-bottom-sheet')).toBeTruthy();
    expect(getByText('Publish listing?')).toBeTruthy();
    expect(getByText('This action will send your listing to moderation.')).toBeTruthy();

    fireEvent.press(getByTestId('publish-progress-confirm-yes'));
    fireEvent.press(getByTestId('publish-progress-confirm-no'));

    expect(onConfirmYes).toHaveBeenCalledTimes(1);
    expect(onConfirmNo).toHaveBeenCalledTimes(1);
  });

  it('renders publishRun mode entries with row testIDs', () => {
    const entries = [
      { id: 'line-1', line: 'Connecting to server...', kind: 'info' as const },
      { id: 'line-2', line: 'Validation passed', kind: 'success' as const },
      { id: 'line-3', line: 'Image upload failed', kind: 'error' as const },
    ];

    const { getByTestId, getByText } = renderWithRestyle(
      <PublishListingProgressModalScreen
        visible
        mode="publishRun"
        confirmTitle="unused"
        confirmDescription="unused"
        yesLabel="unused"
        noLabel="unused"
        runTitle="Publishing in progress"
        entries={entries}
        errorSummary={null}
        showRunFooter={false}
        retryEnabled={false}
        closeLabel="Close"
        retryLabel="Retry"
        publishRunDismissDisabled
        onConfirmYes={jest.fn()}
        onConfirmNo={jest.fn()}
        onCloseRun={jest.fn()}
        onRetryRun={jest.fn()}
        testIDPrefix="publish-progress"
      />,
    );

    expect(getByTestId('publish-progress-run-title')).toBeTruthy();
    expect(getByTestId('publish-progress-log-line-0')).toBeTruthy();
    expect(getByTestId('publish-progress-log-line-1')).toBeTruthy();
    expect(getByTestId('publish-progress-log-line-2')).toBeTruthy();
    expect(getByText('Publishing in progress')).toBeTruthy();
    expect(getByText('Validation passed')).toBeTruthy();
  });

  it('renders failed summary and run footer actions', () => {
    const onCloseRun = jest.fn();
    const onRetryRun = jest.fn();

    const { getByTestId, getByText } = renderWithRestyle(
      <PublishListingProgressModalScreen
        visible
        mode="publishRun"
        confirmTitle="unused"
        confirmDescription="unused"
        yesLabel="unused"
        noLabel="unused"
        runTitle="Publishing in progress"
        entries={[]}
        errorSummary={{
          stageLabel: 'Сохранение',
          message: 'Ошибка',
          httpLine: 'HTTP 500',
          intentLabel: 'Обновление',
          sourceLabel: 'Ответ сервера',
        }}
        showRunFooter
        retryEnabled
        closeLabel="Закрыть"
        retryLabel="Повторить"
        publishRunDismissDisabled={false}
        onConfirmYes={jest.fn()}
        onConfirmNo={jest.fn()}
        onCloseRun={onCloseRun}
        onRetryRun={onRetryRun}
        testIDPrefix="publish-progress"
      />,
    );

    expect(getByTestId('publish-progress-error-summary')).toBeTruthy();
    expect(getByText('HTTP 500')).toBeTruthy();
    fireEvent.press(getByTestId('publish-progress-retry'));
    fireEvent.press(getByTestId('publish-progress-close'));
    expect(onRetryRun).toHaveBeenCalledTimes(1);
    expect(onCloseRun).toHaveBeenCalledTimes(1);
  });

  it('does not close on backdrop when dismiss is disabled', () => {
    const onCloseRun = jest.fn();

    const { getByTestId } = renderWithRestyle(
      <PublishListingProgressModalScreen
        visible
        mode="publishRun"
        confirmTitle="unused"
        confirmDescription="unused"
        yesLabel="unused"
        noLabel="unused"
        runTitle="Publishing in progress"
        entries={[]}
        errorSummary={null}
        showRunFooter={false}
        retryEnabled={false}
        closeLabel="Close"
        retryLabel="Retry"
        publishRunDismissDisabled
        onConfirmYes={jest.fn()}
        onConfirmNo={jest.fn()}
        onCloseRun={onCloseRun}
        onRetryRun={jest.fn()}
        testIDPrefix="publish-progress"
      />,
    );

    fireEvent.press(getByTestId('modal-backdrop'));
    expect(onCloseRun).not.toHaveBeenCalled();
  });
});
