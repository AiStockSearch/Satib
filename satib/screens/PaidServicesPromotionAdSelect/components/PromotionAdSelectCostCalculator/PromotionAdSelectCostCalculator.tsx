/* eslint-disable lingui/no-unlocalized-strings */
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type PromotionAdSelectCalculatorRow = {
  rowKey: string;
  label: string;
  value: string;
};

export type PromotionAdSelectCostCalculatorProps = {
  title: string;
  rows: PromotionAdSelectCalculatorRow[];
  perDayLabel: string;
  perDayValue: string;
  perAdLabel: string;
  perAdValue: string;
};

export const PromotionAdSelectCostCalculator = memo(function PromotionAdSelectCostCalculator(
  props: PromotionAdSelectCostCalculatorProps
) {
  const theme = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        card: {
          backgroundColor: theme.colors.settingsCardSurface,
          borderColor: theme.colors.settingsRowSeparator,
        },
        title: {
          color: theme.colors.foregroundRegular,
        },
        rowLabel: {
          color: theme.colors.foregroundSubdued,
        },
        rowValue: {
          color: theme.colors.foregroundRegular,
        },
      }),
    [theme.colors]
  );

  return (
    <View style={[styles.card, themed.card]} testID='paid-services-ad-select-calculator'>
      <Typography weight='bold' style={[styles.title, themed.title]}>
        {props.title}
      </Typography>
      {props.rows.map((row) => (
        <View key={row.rowKey} style={styles.row}>
          <Typography variant='caption' style={[styles.rowLabel, themed.rowLabel]}>
            {row.label}
          </Typography>
          <Typography variant='caption' weight='medium' style={[styles.rowValue, themed.rowValue]}>
            {row.value}
          </Typography>
        </View>
      ))}
      <View style={styles.separator} />
      <View style={styles.row}>
        <Typography variant='caption' style={[styles.rowLabel, themed.rowLabel]}>
          {props.perDayLabel}
        </Typography>
        <Typography variant='caption' weight='medium' style={[styles.rowValue, themed.rowValue]}>
          {props.perDayValue}
        </Typography>
      </View>
      <View style={styles.row}>
        <Typography variant='caption' style={[styles.rowLabel, themed.rowLabel]}>
          {props.perAdLabel}
        </Typography>
        <Typography variant='caption' weight='medium' style={[styles.rowValue, themed.rowValue]}>
          {props.perAdValue}
        </Typography>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: ms(12),
    paddingHorizontal: s(12),
    paddingVertical: vs(12),
    gap: vs(8),
  },
  title: {
    fontSize: ms(16),
    lineHeight: vs(20),
    marginBottom: vs(2),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: s(8),
  },
  rowLabel: {
    flex: 1,
  },
  rowValue: {
    textAlign: 'right',
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginVertical: vs(2),
  },
});
