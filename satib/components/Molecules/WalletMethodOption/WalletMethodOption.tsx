import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { renderPaymentMethodIcon } from '@/assets/icons/payment';
import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

type WalletMethodId = 'paynet' | 'click' | 'payme';

type WalletMethodOptionProps = {
  id: WalletMethodId;
  title: string;
  isSelected: boolean;
  onSelect: (id: WalletMethodId) => void;
  disabled?: boolean;
};

export const WalletMethodOption = memo(function WalletMethodOption({
  id,
  title,
  isSelected,
  onSelect,
  disabled = false,
}: WalletMethodOptionProps) {
  return (
    <Pressable
      style={[styles.methodRow, isSelected && styles.methodRowSelected, disabled && styles.methodRowDisabled]}
      onPress={() => onSelect(id)}
      disabled={disabled}
      testID={`my-wallet-method-${id}`}
    >
      <View style={styles.methodLeft}>
        {renderPaymentMethodIcon(id)}
        <Typography style={styles.methodTitle}>{title}</Typography>
      </View>

      <View style={[styles.radioOuter, isSelected && styles.radioOuterSelected]}>
        {isSelected ? <View style={styles.radioInner} /> : null}
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  methodRow: {
    borderRadius: ms(8),
    borderWidth: 1,
    borderColor: '#D4D8DC',
    backgroundColor: '#F5F5F5',
    minHeight: vs(36),
    paddingHorizontal: s(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  methodRowSelected: {
    borderColor: '#72C58A',
    backgroundColor: '#F1FBF4',
  },
  methodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(10),
  },
  methodTitle: {
    color: '#2F2F2F',
  },
  radioOuter: {
    width: s(18),
    height: s(18),
    borderRadius: s(9),
    borderWidth: 1,
    borderColor: '#CDD2D8',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
  },
  radioOuterSelected: {
    borderColor: '#72C58A',
  },
  radioInner: {
    width: s(10),
    height: s(10),
    borderRadius: s(5),
    backgroundColor: '#72C58A',
  },
  methodRowDisabled: {
    opacity: 0.5,
  },
});

