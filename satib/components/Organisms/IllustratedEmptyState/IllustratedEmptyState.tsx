import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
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
  const scheme = useColorScheme();
  const text = Colors[scheme].text;
  const mutedSubtitle = scheme === 'dark' ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.45)';
  const iconBg = scheme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)';

  return (
    <View style={styles.wrap} accessibilityRole='summary' testID={testID}>
      {illustration != null ? (
        illustrationBackdrop ? (
          <View style={[styles.illustrationBackdrop, { backgroundColor: iconBg }]}>{illustration}</View>
        ) : (
          <View style={styles.illustrationSlot}>{illustration}</View>
        )
      ) : null}

      <Typography variant='t' weight='bold' style={[styles.title, { color: text }]}>
        {title}
      </Typography>
      <Typography variant='caption' weight='regular' style={[styles.subtitle, { color: mutedSubtitle }]}>
        {subtitle}
      </Typography>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    paddingVertical: vs(24),
    paddingHorizontal: s(8),
    minHeight: vs(160),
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
  },
  subtitle: {
    textAlign: 'center',
    maxWidth: s(220),
  },
});
