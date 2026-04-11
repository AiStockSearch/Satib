import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { MarketingContactsRow } from '@/components/Molecules/MarketingContactsRow';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { MARKETING_CONTACTS_ICONS } from './MarketingContactsBlock.assets';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { SvgXml } from 'react-native-svg';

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
    <View style={[styles.root]}>
      <Typography variant='heading2' weight='bold' style={[styles.title, { color: colors.foregroundRegular }]}>
        {title}
      </Typography>
      <Typography variant='body' weight='regular' style={[styles.subtitle, { color: colors.marketingDownloadSubtitle }]}>
        {subtitle}
      </Typography>
      <View style={{marginHorizontal: s(16), marginBottom: vs(30)}}>
      <CtaButton
        label={ctaLabel}
        onPress={onPressCta}
        leftSlot={<SvgXml xml={MARKETING_CONTACTS_ICONS[0]} width={s(34)} height={s(34)} />}
        variant='primarySolid'
        size='l'
        />
        </View>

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

