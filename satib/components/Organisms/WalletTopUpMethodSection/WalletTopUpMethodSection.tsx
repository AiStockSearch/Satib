import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { WalletMethodOption } from '@/components/Molecules/WalletMethodOption';
import { WalletStepBadge } from '@/components/Molecules/WalletStepBadge';
import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

type WalletMethod = {
  id: 'paynet' | 'click' | 'payme';
  title: string;
};

type WalletTopUpMethodSectionProps = {
  title: string;
  methods: WalletMethod[];
  selectedMethodId: WalletMethod['id'];
  onSelectMethod: (methodId: WalletMethod['id']) => void;
  isLoading?: boolean;
};

export const WalletTopUpMethodSection = memo(function WalletTopUpMethodSection({
  title,
  methods,
  selectedMethodId,
  onSelectMethod,
  isLoading = false,
}: WalletTopUpMethodSectionProps) {
  return (
    <View style={styles.card}>
      <View style={styles.sectionHeader}>
        <WalletStepBadge step={2} />
        <Typography weight='semibold' style={styles.sectionTitle}>
          {title}
        </Typography>
      </View>

      <View style={styles.methodsList}>
        {methods.map((method) => (
          <WalletMethodOption
            key={method.id}
            id={method.id}
            title={method.title}
            isSelected={selectedMethodId === method.id}
            onSelect={onSelectMethod}
            disabled={isLoading}
          />
        ))}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: ms(10),
    backgroundColor: '#fff',
    padding: s(14),
    gap: vs(12),
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(10),
  },
  sectionTitle: {
    color: '#2A2A2A',
    fontSize: s(16),
    lineHeight: vs(16),
  },
  methodsList: {
    gap: vs(8),
  },
});

