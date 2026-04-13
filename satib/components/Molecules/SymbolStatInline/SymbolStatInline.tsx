import { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import { Typography } from '@/components/Typography';
import { FONT_FAMILY } from '@/constants/fontFamily';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { SymbolStatInlineProps } from './SymbolStatInline.types';

export const SymbolStatInline = memo(function SymbolStatInline({ icon, value }: SymbolStatInlineProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: { flexDirection: 'row', alignItems: 'center', gap: s(2) },
        value: {
          color: theme.colors.advertisementListItemSecondary,
          fontFamily: FONT_FAMILY.interRegular,
          fontWeight: 'regular',
          fontSize: ms(14),
          lineHeight: vs(14),
        },
      }),
    [theme.colors.advertisementListItemSecondary],
  );

  return (
    <View style={styles.root}>
      <SvgXml xml={icon} width={20} height={20} />
      <Typography variant='caption' weight='regular' style={styles.value}>
        {value}
      </Typography>
    </View>
  );
});
