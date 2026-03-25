import React from 'react';
import { Pressable, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { SmoothToggleSwitch } from '@/components/Molecules/SmoothToggleSwitch';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal';

import { createPaymentMethodModalStyles } from './PaymentMethodModal.styles';
import type { PaymentMethodModalScreenProps } from './PaymentMethodModal.types';
import { SvgXml } from 'react-native-svg';

function renderMethodIcon(icon?: PaymentMethodModalScreenProps['methods'][number]['icon']) {
  if (!icon) return null;
  if (typeof icon === 'string') {
    return <SvgXml xml={icon} width={20} height={20} />;
  }
  return <>{icon}</>;
}

export function PaymentMethodModalScreen({
  visible,
  title,
  closeLabel,
  methods,
  selectedMethodId,
  bonusEnabled,
  bonusLabel,
  payLabel,
  onClose,
  onSelectMethod,
  onToggleBonus,
  onPay,
}: PaymentMethodModalScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(() => createPaymentMethodModalStyles(theme.colors), [theme.colors]);

  return (
    <ModalWrapper visible={visible} onClose={onClose} bottomSheet>
      <View style={styles.card}>
          <Pressable testID='payment-method-close-button' hitSlop={12} style={styles.closeButton} onPress={onClose}>
            <Typography style={styles.closeText}>{closeLabel}</Typography>
          </Pressable>

        <Typography weight='bold' style={styles.title}>{title}</Typography>

        <View style={styles.list}>
          {methods.map((method) => {
            const isSelected = method.id === selectedMethodId;
            return (
              <Pressable
                key={method.id}
                testID={`payment-method-option-${method.id}`}
                disabled={method.disabled}
                onPress={() => onSelectMethod(method.id)}
                style={[styles.row, isSelected && styles.rowSelected, method.disabled && styles.rowDisabled]}
              >
                <View style={styles.methodIcon}>{renderMethodIcon(method.icon)}</View>
                <View style={styles.rowContent}>
                  <Typography weight='medium' style={styles.rowTitle}>{method.title}</Typography>
                  {!!method.description && <Typography weight='light' style={styles.rowDescription}>{method.description}</Typography>}
                </View>

                <View style={[styles.radioOuter, isSelected && styles.radioOuterSelected]}>
                  {isSelected ? <View style={styles.radioInner} /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.bonusRow}>
          <Typography weight='medium' style={styles.bonusLabel}>{bonusLabel}</Typography>
          <SmoothToggleSwitch value={bonusEnabled} onValueChange={onToggleBonus} testID="payment-method-bonus-toggle" />
        </View>

        <TouchableOpacity testID='payment-method-submit-button' style={styles.payButton} onPress={onPay}>
          <Typography weight='bold' style={styles.payButtonText}>{payLabel}</Typography>
        </TouchableOpacity>
      </View>
    </ModalWrapper>
  );
}
