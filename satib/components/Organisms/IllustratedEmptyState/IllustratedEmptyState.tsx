import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { ms, s, vs } from '@/utils/scale';
import type { IllustratedEmptyStateProps } from './IllustratedEmptyState.types';

/**
 * Центрированный empty state: опциональная иллюстрация + заголовок + пояснение.
 * Иллюстрацию передаёт экран (SVG, SF Symbol, растровая картинка).
 */
export const IllustratedEmptyState = memo(function IllustratedEmptyState({
  title,
  subtitle,
  testID,
  illustration,
  illustrationBackdrop = true,
}: IllustratedEmptyStateProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        illustrationBackdrop: { backgroundColor: colors.modalInlineSurface },
        title: { color: colors.foregroundRegular },
        subtitle: { color: colors.foregroundSubdued },
      }),
    [colors]
  );
  return (
    <View style={[styles.wrap]} accessibilityRole='summary' testID={testID}>
      {illustration != null ? (
        illustrationBackdrop ? (
          <View style={[styles.illustrationBackdrop, themed.illustrationBackdrop]}>{illustration}</View>
        ) : (
          <View style={styles.illustrationSlot}>{illustration}</View>
        )
      ) : null}

      <Typography weight='bold' style={[styles.title, themed.title]}>
        {title}
      </Typography>
      <Typography weight='regular' style={[styles.subtitle, themed.subtitle]}>
        {subtitle}
      </Typography>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    paddingVertical: vs(14),
    paddingHorizontal: s(8),
    minHeight: vs(50),
  },
  illustrationBackdrop: {
    width: s(72),
    height: vs(72),
    borderRadius: ms(18),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: vs(18),
  },
  illustrationSlot: {
    marginBottom: vs(18),
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: vs(8),
    fontSize: ms(14),
    lineHeight: vs(15),
  },
  subtitle: {
    textAlign: 'center',
    maxWidth: s(220),
    fontSize: ms(14),
    lineHeight: vs(15),
  },
});
