import React, { memo, useMemo } from 'react';
import { useTheme } from '@shopify/restyle';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { PaymentItemModel } from '../../Payments.types';

type PaymentHistoryCardProps = {
  item: PaymentItemModel;
  onPress?: () => void;
};

export const PaymentHistoryCard = memo(function PaymentHistoryCard({ item, onPress }: PaymentHistoryCardProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  const detailsTitleColor = item.detailsTitleColor ?? theme.colors.paymentHistoryDetailsLink;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={[styles.card, onPress ? styles.cardInteractive : null]}
      testID={`payment-card-${item.id}`}
      accessibilityRole={onPress ? 'button' : undefined}
    >
      <View style={styles.topRow}>
        <Typography weight='regular' style={styles.title}>
          {item.title}
        </Typography>
        <View style={styles.amountWrap}>
          <Typography weight='medium' style={[styles.amount, { color: item.amountColor }]}>
            {item.amountText}
          </Typography>
          <Typography weight='regular' style={styles.balance}>
            {item.balanceText}
          </Typography>
        </View>
      </View>

      <View style={styles.detailsRow}>
        {item.detailsTitle ? (
          <Typography weight='regular' numberOfLines={2} style={[styles.detailsTitle, { color: detailsTitleColor }]}>
            {item.detailsTitle}
          </Typography>
        ) : null}
        {item.validUntilText ? (
          <Typography weight='light' style={styles.validUntil}>
            {item.validUntilText}
          </Typography>
        ) : null}
      </View>

      <View style={styles.metaRow}>
        <Typography weight='regular' style={styles.metaText}>
          {item.orderNumberText}
        </Typography>
        <Typography weight='regular' style={styles.metaText}>
          {item.dateText}
        </Typography>
      </View>
    </Pressable>
  );
});

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    detailsRow: {
      marginTop: vs(10),
      gap: s(4),
    },
    metaRow: {
      gap: s(2),
      marginTop: vs(10),
    },
    card: {
      borderRadius: 12,
      backgroundColor: colors.paymentHistoryCardSurface,
      paddingHorizontal: s(14),
      paddingVertical: vs(12),
    },
    cardInteractive: {
      borderWidth: 1,
      borderColor: colors.paymentHistoryCardBorderSubtle,
    },
    topRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
    },
    title: {
      color: colors.paymentHistoryTitle,
      fontSize: s(14),
      fontWeight: '500',
      lineHeight: s(14),
      letterSpacing: -s(0.25),
    },
    amountWrap: {
      flexDirection: 'column',
      gap: s(4),
    },
    amount: {
      color: colors.paymentHistoryAmountDefault,
      fontSize: s(14),
      textTransform: 'uppercase',
      textAlign: 'right',
      fontWeight: '500',
      lineHeight: s(14),
    },
    balance: {
      color: colors.paymentHistoryBalance,
      fontSize: s(12),
      textAlign: 'right',
      fontWeight: '500',
      lineHeight: s(12),
    },
    detailsTitle: {
      color: colors.paymentHistoryDetailsLink,
      fontSize: s(12),
      fontWeight: '500',
      lineHeight: s(12),
      letterSpacing: -s(0.25),
    },
    validUntil: {
      color: colors.paymentHistoryValidUntil,
      fontSize: s(12),
      fontWeight: '400',
      lineHeight: s(12),
    },
    metaText: {
      color: colors.paymentHistoryMeta,
      fontSize: s(12),
      fontWeight: '400',
      lineHeight: s(12),
    },
  });
}
