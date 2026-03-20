import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';
import { SvgXml } from 'react-native-svg';
import { MARKETING_CONTACTS_ICONS } from './MarketingContactsBlock.assets';

export type MarketingContactsBlockProps = {
  title: string;
  subtitle: string;
  ctaLabel: string;
  items: Array<{ type: 'phone' | 'email' | 'address'|'time'; label: string; value: string }>;
  onPressCta: () => void;
  handlePressRow: (label: 'phone' | 'email' | 'address') => void;
};

type PressableContactType = 'phone' | 'email' | 'address';

function isPressableContactType(type: MarketingContactsBlockProps['items'][number]['type']): type is PressableContactType {
  return type === 'phone' || type === 'email' || type === 'address';
}

export const MarketingContactsBlock = memo(function MarketingContactsBlock({
  title,
  subtitle,
  ctaLabel,
  items,
  onPressCta,
  handlePressRow
}: MarketingContactsBlockProps) {
  return (
    <View style={styles.root}>
      <Typography variant='heading2' weight='bold' style={styles.title}>
        {title}
      </Typography>
      <Typography variant='body' weight='regular' style={styles.subtitle}>
        {subtitle}
      </Typography>
      <Pressable accessibilityRole='button' onPress={onPressCta} style={styles.cta}>
        <SvgXml xml={MARKETING_CONTACTS_ICONS[0]} width={s(34)} height={s(34)} />

        <Typography variant='button' weight='semibold' style={styles.ctaText}>
          {ctaLabel}
        </Typography>
      </Pressable>

      <View style={styles.list}>
        {items.map((it, index) => {
          const onPressRow = () => {
            if (isPressableContactType(it.type)) {
              handlePressRow(it.type);
            }
          };

          return (
          <View key={`${it.label}-${index}`} style={styles.row}>
            <Pressable
              onPress={onPressRow}
              style={styles.rowText} accessibilityLabel={it.label}>
              <Typography variant='caption' weight='regular' style={styles.rowLabel}>
                {it.label}
              </Typography>
              <Typography variant='body' weight='regular' style={styles.rowValue}>
                {it.value}
              </Typography>
            </Pressable>
            <SvgXml
              xml={MARKETING_CONTACTS_ICONS[(index + 1) % MARKETING_CONTACTS_ICONS.length]}
              width={s(54)}
              height={s(54)}
            />
          </View>
        )})}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    marginTop: vs(16),
    padding: s(16),
    backgroundColor: '#F3F3F3',
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    marginVertical: vs(12),
    textAlign: 'center',
    fontSize: ms(16),
    lineHeight: vs(18),
    letterSpacing: -0.6,
    color: '#636970',
  },
  cta: {
    marginTop: vs(16),
    backgroundColor: '#4BAEEA',
    borderRadius: ms(14),
    paddingVertical: vs(14),
    paddingHorizontal: s(16),
    flexDirection: 'row',
    gap: s(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  ctaText: {
    color: '#fff',
  },
  list: {
    marginTop: vs(14),
    gap: vs(10),
  },
  row: {
    backgroundColor: '#FFFFFF',
    borderRadius: ms(16),
    padding: s(14),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowText: {
    flex: 1,
    paddingRight: s(10),
  },
  rowLabel: {
    opacity: 0.45,
    fontSize: ms(12),
    lineHeight: vs(14),
  },
  rowValue: {
    marginTop: vs(6),
    fontSize: ms(16),
    letterSpacing: -0.6,
    lineHeight: vs(18),
    fontWeight: '600',
  },
});

