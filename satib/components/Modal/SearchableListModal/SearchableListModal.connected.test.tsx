/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { SearchableListModalConnected } from './SearchableListModal.connected';
import type { SearchableListModalScreenProps } from './SearchableListModal.types';

let lastScreenProps: SearchableListModalScreenProps | null = null;

jest.mock('@/wrapper/Modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

jest.mock('./SearchableListModal.screen', () => {
  const React = require('react');
  return {
    SearchableListModalScreen: (props: SearchableListModalScreenProps) => {
      lastScreenProps = props;
      return React.createElement('mock-screen');
    },
  };
});

describe('SearchableListModalConnected (controlled multi-select)', () => {
  it('updates draft selection locally so UI reflects toggles before submit', () => {
    const onClose = jest.fn();
    const onSubmitSelection = jest.fn();
    lastScreenProps = null;

    render(
      <LinguiProvider>
        <SearchableListModalConnected
          visible
          onClose={onClose}
          mode="multi"
          items={[
            { id: 'it_telecom', label: 'it_telecom' },
            { id: 'marketing', label: 'marketing' },
          ]}
          // Controlled selectedIds from parent (typical for form screens)
          selectedIds={[]}
          onSubmitSelection={onSubmitSelection}
        />
      </LinguiProvider>,
    );

    expect(lastScreenProps).not.toBeNull();
    expect(lastScreenProps!.selectedIds).toEqual([]);

    // Toggle one item; selection should be reflected in screen props immediately.
    act(() => {
      lastScreenProps?.onToggleItem('it_telecom');
    });
    expect(lastScreenProps).not.toBeNull();
    expect(lastScreenProps!.selectedIds).toEqual(['it_telecom']);

    // Submit should use the latest draft value.
    act(() => {
      lastScreenProps?.onSubmit();
    });
    expect(onSubmitSelection).toHaveBeenCalledWith({ selectedIds: ['it_telecom'], query: '' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

