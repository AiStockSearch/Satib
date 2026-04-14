/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import fixtures from '../__fixtures__/PaymentMethodModal.fixture';

jest.mock('@/wrapper/Modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
    ModalDraftWrapper: ({ children, initialDraft, onClose, onSubmit, guard, ref }: any) => {
      const [draft, setDraft] = React.useState(initialDraft);
      const submit = () => {
        const guardResult = guard?.(draft) ?? { ok: true };
        if (!guardResult.ok) return false;
        onSubmit(draft);
        onClose();
        return true;
      };

      React.useImperativeHandle(
        ref,
        () => ({
          open: (nextInitialDraft?: any) => setDraft(nextInitialDraft ?? initialDraft),
          close: onClose,
          reset: () => setDraft(initialDraft),
          submit,
          getDraft: () => draft,
        }),
        [draft, initialDraft, onClose],
      );

      return children({ draft, setDraft, close: onClose, submit, reset: () => setDraft(initialDraft) });
    },
  };
});

jest.mock('@/components/Molecules/SmoothToggleSwitch', () => {
  const React = require('react');
  const { Pressable, View } = require('react-native');
  return {
    SmoothToggleSwitch: ({ value, onValueChange, testID }: { value: boolean; onValueChange: (next: boolean) => void; testID?: string }) =>
      React.createElement(
        Pressable,
        { testID, onPress: () => onValueChange(!value) },
        React.createElement(View, { testID: `${testID}-state-${value ? 'on' : 'off'}` }),
      ),
  };
});

describe('PaymentMethodModal fixtures', () => {
  it('exports expected fixture scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(
      expect.arrayContaining(['Default', 'WithoutBonus', 'GuardBlocked', 'PreselectedMethod', 'LargeAmounts']),
    );
  });

  it('guard fixture shows blocked status on submit', () => {
    const GuardBlocked = fixtures.GuardBlocked as React.ComponentType;
    const { getByTestId } = render(
      <LinguiProvider>
        <GuardBlocked />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('fixture-guard-submit'));
    expect(String(getByTestId('fixture-guard-status').props.children)).toContain('blocked');
  });
});
