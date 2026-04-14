import React from 'react';
import { Pressable, View } from 'react-native';
import { Typography } from '@/components/Typography';

import { PaymentMethodModalConnected } from '../PaymentMethodModal.connected';
import type { PaymentMethodModalHandle } from '../PaymentMethodModal.types';
import { vs } from '@/utils/scale';

function GuardBlockedFixture() {
  const modalRef = React.useRef<PaymentMethodModalHandle>(null);
  const [visible, setVisible] = React.useState(true);
  const [status, setStatus] = React.useState<'idle' | 'blocked' | 'submitted' | 'closed'>('idle');

  const handleOnClose = () => {
    setVisible(false);
    setStatus('closed');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', paddingTop: vs(100) }}>
      <Pressable
        testID='fixture-reopen-modal'
        onPress={() => {
          setVisible(true);
          setStatus('idle');
        }}
      >
        <Typography>Reopen modal</Typography>
      </Pressable>
      <Pressable
        testID='fixture-guard-submit'
        onPress={() => {
          const ok = modalRef.current?.submit() ?? false;
          setStatus(ok ? 'submitted' : 'blocked');
        }}
      >
        <Typography>Try submit from fixture</Typography>
      </Pressable>
      <Typography testID='fixture-guard-status'>Status: {status}</Typography>
      <PaymentMethodModalConnected
        ref={modalRef}
        visible={visible}
        onClose={handleOnClose}
        walletAmount={120000}
        bonusAmount={300}
        payAmount={5820}
        guard={() => {
          setStatus('blocked');
          handleOnClose();
          return { ok: false, reason: 'blocked-by-fixture' };
        }}
        onSubmit={() => {
          setStatus('submitted');
        }}
      />
    </View>
  );
}

export default {
  Default: () => (
    <PaymentMethodModalConnected visible onClose={() => {}} walletAmount={120000} bonusAmount={300} payAmount={5820} />
  ),
  WithoutBonus: () => (
    <PaymentMethodModalConnected
      visible
      onClose={() => {}}
      walletAmount={100000}
      bonusAmount={0}
      payAmount={6400}
      initialBonusEnabled={false}
      payLabel="Оплатить 6 400 сум"
      bonusLabel="Бонусы не использовать"
    />
  ),
  GuardBlocked: () => <GuardBlockedFixture />,
  PreselectedMethod: () => (
    <PaymentMethodModalConnected
      visible
      onClose={() => {}}
      walletAmount={120000}
      bonusAmount={300}
      payAmount={5820}
      initialMethodId='payme'
    />
  ),
  LargeAmounts: () => (
    <PaymentMethodModalConnected
      visible
      onClose={() => {}}
      walletAmount={987654321}
      bonusAmount={12500}
      payAmount={12345678}
    />
  ),
  Hidden: () => (
    <PaymentMethodModalConnected
      visible={false}
      onClose={() => {}}
      walletAmount={120000}
      bonusAmount={300}
      payAmount={5820}
    />
  ),
};
