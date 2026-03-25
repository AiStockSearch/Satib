import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { ms, s } from '@/utils/scale';

type FallbackIconProps = {
  size?: number;
  color?: string;
};

export function FallbackIcon({ size, color: colorProp }: FallbackIconProps) {
  const theme = useTheme<AppRestyleTheme>();
  const color = colorProp ?? theme.colors.modalIconDefault;
  const iconSize = size ?? s(16);
  return (
    <View
      style={[
        styles.dot,
        { width: iconSize, height: iconSize, borderRadius: iconSize / 2, backgroundColor: color },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  dot: {
    borderRadius: ms(99),
  },
});
