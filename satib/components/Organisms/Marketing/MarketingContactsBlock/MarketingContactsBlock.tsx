import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { MarketingContactsButton } from '@/components/Molecules/MarketingContactsButton';
import { MarketingContactsRow } from '@/components/Molecules/MarketingContactsRow';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { MARKETING_CONTACTS_ICONS } from './MarketingContactsBlock.assets';

export type MarketingContactsBlockProps = {
  title: string;
  subtitle: string;
  ctaLabel: string;
  items: Array<{ type: 'phone' | 'email' | 'address' | 'time'; label: string; value: string }>;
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
  const { colors } = useTheme<AppRestyleTheme>();
  return (
    <View style={[styles.root, { backgroundColor: colors.backgroundSubdued }]}>
      <Typography variant='heading2' weight='bold' style={styles.title}>
        {title}
      </Typography>
      <Typography variant='body' weight='regular' style={[styles.subtitle, { color: colors.marketingDownloadSubtitle }]}>
        {subtitle}
      </Typography>
      <MarketingContactsButton label={ctaLabel} onPress={onPressCta} iconXml={MARKETING_CONTACTS_ICONS[0]} />

      <View style={styles.list}>
        {items.map((it, index) => {
          try {
            const onPressRow = () => {
              if (isPressableContactType(it.type)) {
                handlePressRow(it.type);
              }
            };

            return (
              <MarketingContactsRow
                key={`${it.label}-${index}`}
                label={it.label}
                value={it.value}
                iconXml={MARKETING_CONTACTS_ICONS[(index
                  + 1) % MARKETING_CONTACTS_ICONS.length]}
                onPressIcon={onPressRow}
              />
            );

          } catch (error) {
            return <View />;
          }
        })}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    marginTop: vs(16),
  },
  title: {
    textAlign: 'center',
    marginTop: vs(30),
    marginBottom: vs(15),
  },
  subtitle: {
    marginBottom: vs(25),
    textAlign: 'center',
    fontSize: ms(16),
    lineHeight: vs(18),
    letterSpacing: -0.6,
  },
  list: {
    gap: vs(8),
    marginHorizontal: s(16),
    marginBottom: vs(30),
  },
});

