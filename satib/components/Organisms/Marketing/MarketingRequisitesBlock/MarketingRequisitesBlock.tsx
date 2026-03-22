/* eslint-disable lingui/no-unlocalized-strings */
import React, { memo, useCallback, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { SymbolView } from 'expo-symbols';

import { IllustratedEmptyState } from '@/components/Organisms/IllustratedEmptyState';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast';
import { Typography } from '@/components/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { ms, s, vs } from '@/utils/scale';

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
  const scheme = useColorScheme();
  const text = Colors[scheme].text;
  const symbolTint = scheme === 'dark' ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.45)';

  const onCopyValue = useCallback((value: string) => {
    void Clipboard.setStringAsync(value).then(() => {
      showBriefHintToast('Скопировано');
    });
  }, []);

  if (rows.length === 0) {
    return (
      <View style={styles.root} testID={testID}>
        <Typography variant='heading2' weight='medium' style={[styles.title, { color: text }]}>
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
                tintColor={symbolTint}
              />
            )
          }
        />
      </View>
    );
  }

  return (
    <View style={styles.root} testID={testID}>
      <Typography variant='heading2' weight='medium' style={[styles.title, { color: text }]}>
        {title}
      </Typography>

      <View style={styles.table}>
        {rows.map((row, index) => (
          <View
            key={`${row.label}-${index}`}
            style={[styles.row, index % 2 === 0 ? styles.rowEven : styles.rowOdd]}
          >
            <Typography variant='caption' weight='light' style={styles.label}>
              {row.label}
            </Typography>
            <Typography onPress={() => onCopyValue(row.value)} variant='caption' weight='regular' style={styles.value}>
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
    flex: 0.3,
    color: '#4C4C4C',
    lineHeight: vs(16),
  },
  value: {
    flex: 0.7,
    color: '#1A1A1A',
    textAlign: 'left',
    lineHeight: vs(16),
  },
});
