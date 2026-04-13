import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type PaidServicesPromoBannerProps = {
  message: string;
};

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    wrap: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.settingsCardSurface,
      borderRadius: ms(12),
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.settingsCardBorder,
      paddingVertical: vs(10),
      paddingHorizontal: s(12),
      marginBottom: vs(12),
      gap: s(10),
    },
    iconBox: {
      width: s(40),
      height: s(40),
      borderRadius: ms(8),
      backgroundColor: colors.promotionWashTop,
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: {
      flex: 1,
      color: colors.foregroundRegular,
    },
  });
}

export const PaidServicesPromoBanner = memo(function PaidServicesPromoBanner({ message }: PaidServicesPromoBannerProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  const giftTint = theme.colors.promotionIconTop;

  return (
    <View style={styles.wrap} testID='paid-services-promo-banner'>
      <View style={styles.iconBox}>
        <SymbolView name={'gift.fill' as any} size={s(22)} tintColor={giftTint} />
      </View>
      <Typography variant='body' weight='medium' style={styles.text}>
        {message}
      </Typography>
    </View>
  );
});
