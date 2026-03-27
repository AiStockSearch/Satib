/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { PaymentMethodModalConnected } from './PaymentMethodModal.connected';

jest.mock('@/wrapper/Modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
    ModalDraftWrapper: ({ children, initialDraft, onClose, onSubmit, guard }: any) => {
      const [draft, setDraft] = React.useState(initialDraft);
      return children({
        draft,
        setDraft,
        close: onClose,
        submit: () => {
          const guardResult = guard?.(draft) ?? { ok: true };
          if (!guardResult.ok) return false;
          onSubmit(draft);
          onClose();
          return true;
        },
        reset: () => {},
      });
    },
  };
});

jest.mock('@/components/Molecules/SmoothToggleSwitch', () => {
  const React = require('react');
  const { Pressable, View } = require('react-native');
  return {
    SmoothToggleSwitch: ({
      value,
      onValueChange,
      testID,
    }: {
      value: boolean;
      onValueChange: (nextValue: boolean) => void;
      testID?: string;
    }) =>
      React.createElement(
        Pressable,
        { testID, onPress: () => onValueChange(!value) },
        React.createElement(View, { testID: `${testID}-state-${value ? 'on' : 'off'}` }),
      ),
  };
});

describe('PaymentMethodModalConnected integration', () => {
  it('submits with wallet and toggled bonus (external methods disabled)', () => {
    const onClose = jest.fn();
    const onSubmit = jest.fn();
    const onMethodChange = jest.fn();
    const onBonusChange = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <PaymentMethodModalConnected
          visible
          onClose={onClose}
          walletAmount={120000}
          bonusAmount={300}
          payAmount={5820}
          onMethodChange={onMethodChange}
          onBonusChange={onBonusChange}
          onSubmit={onSubmit}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('payment-method-option-click'));
    fireEvent.press(getByTestId('payment-method-bonus-toggle'));
    fireEvent.press(getByTestId('payment-method-submit-button'));

    expect(onMethodChange).not.toHaveBeenCalled();
    expect(onBonusChange).toHaveBeenCalledWith(false);
    expect(onSubmit).toHaveBeenCalledWith({
      methodId: 'wallet',
      bonusEnabled: false,
      payAmount: 5820,
    });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not submit when guard fails and still allows close', () => {
    const onClose = jest.fn();
    const onSubmit = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <PaymentMethodModalConnected
          visible
          onClose={onClose}
          walletAmount={120000}
          bonusAmount={300}
          payAmount={5820}
          guard={() => ({ ok: false, reason: 'blocked' })}
          onSubmit={onSubmit}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('payment-method-submit-button'));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.press(getByTestId('payment-method-close-button'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('returns null method when wallet is insufficient (all externals disabled)', () => {
    const onClose = jest.fn();
    const onSubmit = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <PaymentMethodModalConnected
          visible
          onClose={onClose}
          walletAmount={100}
          bonusAmount={0}
          payAmount={5820}
          onSubmit={onSubmit}
        />
      </LinguiProvider>,
    );

    // Pressable is disabled, so selection should not change to wallet.
    fireEvent.press(getByTestId('payment-method-option-wallet'));
    fireEvent.press(getByTestId('payment-method-submit-button'));

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        methodId: null,
        payAmount: 5820,
      }),
    );
  });
});

