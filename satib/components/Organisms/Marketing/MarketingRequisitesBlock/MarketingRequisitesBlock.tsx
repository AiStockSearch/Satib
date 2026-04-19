/* eslint-disable lingui/no-unlocalized-strings */
import React, { memo, useCallback, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { SymbolView } from 'expo-symbols';
import { useTheme } from '@shopify/restyle';

import { IllustratedEmptyState } from '@/components/Organisms/IllustratedEmptyState';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

export type MarketingRequisitesRow = {
  label: string;
  value: string;
};

export type MarketingRequisitesBlockProps = {
  title: string;
  rows: MarketingRequisitesRow[];
  testID?: string;
  /** Заголовок пустого состояния (под иконкой). */
  emptyStateTitle?: string;
  /** Пояснение под заголовком пустого состояния. */
  emptyStateSubtitle?: string;
  /** Своя иллюстрация (SVG и т.д.). Без неё — SF Symbol по умолчанию. */
  emptyIllustration?: ReactNode;
  /** Подложка под иллюстрацию; см. `IllustratedEmptyState`. */
  emptyIllustrationBackdrop?: boolean;
};

const DEFAULT_EMPTY_TITLE = 'Недостаточно данных';
const DEFAULT_EMPTY_SUBTITLE =
  'Список реквизитов появится здесь, когда данные будут доступны.';

export const MarketingRequisitesBlock = memo(function MarketingRequisitesBlock({
  title,
  rows,
  testID,
  emptyStateTitle = DEFAULT_EMPTY_TITLE,
  emptyStateSubtitle = DEFAULT_EMPTY_SUBTITLE,
  emptyIllustration,
  emptyIllustrationBackdrop,
}: MarketingRequisitesBlockProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  const onCopyValue = useCallback((value: string) => {
    void Clipboard.setStringAsync(value).then(() => {
      showBriefHintToast('Скопировано');
    });
  }, []);

  if (rows.length === 0) {
    return (
      <View style={styles.root} testID={testID}>
        <Typography variant='heading2' weight='medium' style={[styles.title, { color: colorsConstants.mainColor.text }]}>
          {title}
        </Typography>

        <IllustratedEmptyState
          title={emptyStateTitle}
          subtitle={emptyStateSubtitle}
          testID={testID ? `${testID}-empty` : undefined}
          illustrationBackdrop={emptyIllustrationBackdrop}
          illustration={
            emptyIllustration !== undefined ? (
              emptyIllustration
            ) : (
              <SymbolView
                name={{ ios: 'doc.text.magnifyingglass', android: 'find_in_page', web: 'find_in_page' }}
                size={s(28)}
                tintColor={colors.marketingValuesSymbolTint}
              />
            )
          }
        />
      </View>
    );
  }

  return (
    <View style={styles.root} testID={testID}>
      <Typography variant='heading2' weight='medium' style={[styles.title, { color: colorsConstants.mainColor.text }]}>
        {title}
      </Typography>

      <View style={styles.table}>
        {rows.map((row, index) => (
          <View
            key={`${row.label}-${index}`}
            style={[
              styles.row,
              index % 2 === 0
                ? [styles.rowEven, { backgroundColor: colorsConstants.mainColor.background }]
                : [styles.rowOdd, { backgroundColor: colorsConstants.footerLink.background }],
            ]}
          >
            <Typography
              weight='regular'
              style={[styles.label, { color: colorsConstants.footerLink.text }]}
            >
              {row.label}
            </Typography>
            <Typography
              onPress={() => onCopyValue(row.value)}
              weight='medium'
              style={[styles.value, { color: colorsConstants.mainColor.text }]}
            >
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
    paddingTop: vs(16),
  },
  title: {
    paddingHorizontal: s(16),
    marginBottom: vs(25),
    fontSize: ms(24),
    lineHeight: vs(28),
    letterSpacing: -0.6,
  },
  table: {
    borderRadius: ms(8),
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: s(16),
    paddingVertical: vs(10),
    gap: s(8),
  },
  rowEven: {
    backgroundColor: 'transparent',
  },
  rowOdd: {
    backgroundColor: 'transparent',
  },
  label: {
    flex: 0.3,
    fontSize: ms(14),
    lineHeight: vs(16),
    letterSpacing: -0.6,
  },
  value: {
    flex: 0.7,
    fontSize: ms(14),
    textAlign: 'left',
    letterSpacing: -0.6,
    lineHeight: vs(16),
  },
});
