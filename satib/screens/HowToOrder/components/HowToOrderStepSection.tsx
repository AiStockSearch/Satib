import { useTheme } from '@shopify/restyle';
import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { s, vs } from '@/utils/scale';

type HowToOrderStepSectionProps = {
  title: string;
  description?: string;
  bullets?: string[];
};

export function HowToOrderStepSection({ title, description, bullets }: HowToOrderStepSectionProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        title: { color: colors.staticInfoTextPrimary },
        body: { color: colors.staticInfoTextSecondary },
      }),
    [colors]
  );
  return (
    <View style={styles.stepBlock}>
      <Typography variant='t' family='inter' weight='semibold' style={[styles.stepTitle, themed.title]}>
        {title}
      </Typography>

      {description ? (
        <Typography variant='button' family='inter' weight='regular' style={[styles.stepText, themed.body]}>
          {description}
        </Typography>
      ) : null}

      {bullets?.map((bullet) => (
        <View key={bullet} style={styles.bulletRow}>
          <Typography variant='button' family='inter' weight='regular' style={[styles.bulletGlyph, styles.stepText, themed.body]}>
            {'\u2022'}
          </Typography>
          <Typography variant='button' family='inter' weight='regular' style={[styles.stepText, themed.body]}>
            {bullet}
          </Typography>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  stepBlock: {
    marginTop: vs(20),
    paddingHorizontal: s(16),
  },
  stepTitle: {
    marginBottom: vs(8),
  },
  stepText: {
    lineHeight: vs(22),
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingRight: s(4),
  },
  bulletGlyph: {
    width: s(14),
  },
});
