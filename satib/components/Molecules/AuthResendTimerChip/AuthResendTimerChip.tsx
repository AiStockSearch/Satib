import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import type { AppRestyleTheme } from '@/theme';
import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

export type AuthResendTimerChipProps = {
  label: string;
  testID?: string;
};

const TIMER_ICON_XML = `
<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15.5625 9.9375C15.5625 13.56 12.6225 16.5 9 16.5C5.3775 16.5 2.4375 13.56 2.4375 9.9375C2.4375 6.315 5.3775 3.375 9 3.375C12.6225 3.375 15.5625 6.315 15.5625 9.9375Z" stroke="#232325" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9 6V9.75" stroke="#232325" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M6.75 1.5H11.25" stroke="#232325" stroke-width="1.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

export const AuthResendTimerChip = memo(function AuthResendTimerChip({
  label,
  testID = 'auth-resend-timer-chip',
}: AuthResendTimerChipProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        chip: {
          paddingHorizontal: s(12),
          paddingVertical: vs(6),
          borderRadius: ms(10),
          backgroundColor: colorsConstants.footerLink.background,
          flexDirection: 'row',
          alignItems: 'center',
          gap: vs(4),
        },
        text: {
          color: colorsConstants.mainColor.text,
          opacity: 0.8,
          fontSize: ms(12),
          lineHeight: vs(14),
        },
      }),
    [colors]
  );

  return (
    <View style={styles.chip} testID={testID}>
      <SvgXml xml={TIMER_ICON_XML} />
      <Typography variant='caption' weight='medium' style={styles.text}>
        {label}
      </Typography>
    </View>
  );
});

