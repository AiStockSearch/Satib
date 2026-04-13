/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { PublishListingProgressModalScreen } from './PublishListingProgressModal.screen';

jest.mock('@/wrapper/Modal/wrapper.modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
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
        publishRunDismissDisabled={false}
        onConfirmYes={onConfirmYes}
        onConfirmNo={onConfirmNo}
        testIDPrefix="publish-progress"
      />,
    );

    expect(getByTestId('modal-wrapper-mock')).toBeTruthy();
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
        publishRunDismissDisabled
        onConfirmYes={jest.fn()}
        onConfirmNo={jest.fn()}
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
});
