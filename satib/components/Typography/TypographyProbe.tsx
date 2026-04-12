import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { s } from '@/utils/scale';

import { Typography } from './Typography';
import type { TypographyFamily, TypographyWeight, TypographyVariant } from './Typography.types';

const VARIANTS: TypographyVariant[] = ['title', 'h1', 't', 'span'];

export function TypographyProbe({
  family = 'inter',
  weight = 'regular',
  italic = false,
}: {
  family?: TypographyFamily;
  weight?: TypographyWeight;
  italic?: boolean;
}) {
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Typography testID='typography-probe-title' variant='caption' family='inter'>
          TypographyProbe (family={family}, weight={weight}, italic={String(italic)})
        </Typography>
      </View>

      {VARIANTS.map((variant) => (
        <View key={variant} style={styles.row}>
          <Typography testID={`typography-probe-label-${variant}`} variant='caption' family='inter'>
            {variant}
          </Typography>
          <Typography
            testID={`typography-probe-value-${variant}`}
            variant={variant}
            family={family}
            weight={weight}
            italic={italic}
          >
            Lorem ipsum dolor sit amet
          </Typography>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    padding: s(16),
    gap: s(14),
  },
  section: {
    paddingBottom: s(6),
  },
  row: {
    gap: s(6),
  },
});
