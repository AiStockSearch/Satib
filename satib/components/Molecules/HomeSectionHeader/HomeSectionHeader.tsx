import { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import { FONT_FAMILY } from '@/constants/fontFamily';
import type { AppRestyleTheme } from '@/theme';
import { colors as colorsConstants } from '@/constants/Colors';

import { s, vs } from '@/utils/scale';

export type HomeSectionHeaderProps = {
  title: string;
};

export const HomeSectionHeader = memo(function HomeSectionHeader({ title }: HomeSectionHeaderProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        wrap: {
          marginHorizontal: s(16),
          marginBottom: vs(20),
        },
        title: {
          fontFamily: FONT_FAMILY.interBold,
          fontSize: 24,
          lineHeight: 26,
          fontWeight: '700',
          color: colorsConstants.mainColor.text,
        },
      }),
    [theme.colors.foregroundRegular],
  );

  return (
    <View style={styles.wrap} testID='home-section-header'>
      <Typography weight='bold' style={styles.title}>
        {title}
      </Typography>
    </View>
  );
});

