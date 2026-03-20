/* eslint-disable lingui/no-unlocalized-strings */
import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

export type MarketingRequisitesRow = {
  label: string;
  value: string;
};

export type MarketingRequisitesBlockProps = {
  title: string;
  rows: MarketingRequisitesRow[];
  testID?: string;
};

export const MarketingRequisitesBlock = memo(function MarketingRequisitesBlock({
  title,
  rows,
  testID,
}: MarketingRequisitesBlockProps) {
  return (
    <View style={styles.root} testID={testID}>
      <Typography variant='heading2' weight='bold' style={styles.title}>
        {title}
      </Typography>

      <View style={styles.table}>
        {rows.map((row, index) => (
          <View
            key={`${row.label}-${index}`}
            style={[styles.row, index % 2 === 0 ? styles.rowEven : styles.rowOdd]}
          >
            <Typography variant='caption' weight='regular' style={styles.label}>
              {row.label}
            </Typography>
            <Typography variant='caption' weight='medium' style={styles.value}>
              {row.value}
            </Typography>
          </View>
        ))}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    paddingHorizontal: s(16),
    paddingTop: vs(16),
  },
  title: {
    marginBottom: vs(12),
    fontSize: ms(24),
    lineHeight: vs(28),
    color: '#121212',
  },
  table: {
    borderRadius: ms(8),
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: s(12),
    paddingVertical: vs(10),
    gap: s(8),
  },
  rowEven: {
    backgroundColor: '#F1F1F1',
  },
  rowOdd: {
    backgroundColor: '#ECECEC',
  },
  label: {
    flex: 1,
    color: '#4C4C4C',
    lineHeight: vs(16),
  },
  value: {
    flex: 1,
    color: '#1A1A1A',
    textAlign: 'left',
    lineHeight: vs(16),
  },
});
