import { CtaButton } from '@/components/Molecules/CtaButton';
import { MarketingContactsRow } from '@/components/Molecules/MarketingContactsRow';
import { Typography } from '@/components/Typography';
import { colors } from '@/constants/Colors';
import { ms, s, vs } from '@/utils/scale';
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { MARKETING_CONTACTS_ICONS } from './MarketingContactsBlock.assets';
import { colors as colorsConstants } from '@/constants/Colors';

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
  return (
    <View style={[styles.root]}>
      <Typography variant='heading2' weight='bold' style={[styles.title, {
        textAlign: 'center',
        color: colors.mainColor.text }]}>
        {title}
      </Typography>
      <Typography variant='body' weight='regular' style={[styles.subtitle, { 
        paddingHorizontal: s(12),
        color: colors.mainColor.text }]}>
        {subtitle}
      </Typography>
      <View style={{marginHorizontal: s(16)}}>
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
    backgroundColor:colorsConstants.footerLink.background,
    marginHorizontal:ms(16),
    borderRadius:ms(16),
    paddingTop:vs(26),
    paddingBottom:vs(26),
    padding:ms(6),
    gap:vs(24)
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    fontSize: vs(14),
    lineHeight: vs(16),
    letterSpacing: -0.6,
  },
  list: {
    gap: vs(12),
    marginHorizontal: s(16),
  },
});

