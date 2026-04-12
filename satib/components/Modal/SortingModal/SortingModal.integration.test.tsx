/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { Text } from 'react-native';
import { fireEvent } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { SortingModalConnected } from './SortingModal.connected';

jest.mock('@/wrapper/Modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

describe('SortingModalConnected integration', () => {
  it('calls onSelect and onClose when user selects option', () => {
    const onClose = jest.fn();
    const onSelect = jest.fn();

    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <SortingModalConnected visible onClose={onClose} onSelect={onSelect} />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('sorting-modal-option-new'));

    expect(onSelect).toHaveBeenCalledWith('new');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when close button pressed', () => {
    const onClose = jest.fn();
    const onSelect = jest.fn();

    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <SortingModalConnected visible onClose={onClose} onSelect={onSelect} />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('sorting-modal-close-close-button'));

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onSelect).not.toHaveBeenCalled();
  });

  it.each([
    ['new', 'sorting-modal-option-new'],
    ['old', 'sorting-modal-option-old'],
    ['positive', 'sorting-modal-option-positive'],
    ['negative', 'sorting-modal-option-negative'],
    ['with-photo', 'sorting-modal-option-with-photo'],
  ])('selects option %s', (expectedId, testId) => {
    const onClose = jest.fn();
    const onSelect = jest.fn();

    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <SortingModalConnected visible onClose={onClose} onSelect={onSelect} />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId(testId));

    expect(onSelect).toHaveBeenCalledWith(expectedId);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('renders optional leading icon on option row', () => {
    const onSelect = jest.fn();
    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <SortingModalConnected
          visible
          onClose={() => {}}
          onSelect={onSelect}
          options={[{ id: 'x', label: 'With icon', icon: <Text testID='sort-row-icon'>ico</Text> }]}
        />
      </LinguiProvider>,
    );

    expect(getByTestId('sort-row-icon')).toBeTruthy();
    fireEvent.press(getByTestId('sorting-modal-option-x'));
    expect(onSelect).toHaveBeenCalledWith('x');
  });

  it('renders nothing when hidden', () => {
    const onClose = jest.fn();
    const onSelect = jest.fn();

    const { queryByTestId } = renderWithRestyle(
      <LinguiProvider>
        <SortingModalConnected visible={false} onClose={onClose} onSelect={onSelect} />
      </LinguiProvider>,
    );

    expect(queryByTestId('modal-wrapper-mock')).toBeNull();
  });
});
