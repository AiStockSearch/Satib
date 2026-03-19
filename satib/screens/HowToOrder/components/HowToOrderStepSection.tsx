import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

type HowToOrderStepSectionProps = {
  title: string;
  description?: string;
  bullets?: string[];
};

export function HowToOrderStepSection({ title, description, bullets }: HowToOrderStepSectionProps) {
  return (
    <View style={styles.stepBlock}>
      <Typography variant='t' family='inter' weight='semibold' style={styles.stepTitle}>
        {title}
      </Typography>

      {description ? (
        <Typography variant='button' family='inter' weight='regular' style={styles.stepText}>
          {description}
        </Typography>
      ) : null}

      {bullets?.map((bullet) => (
        <View key={bullet} style={styles.bulletRow}>
          <Typography variant='button' family='inter' weight='regular' style={styles.bulletDot}>
            {'\u2022'}
          </Typography>
          <Typography variant='button' family='inter' weight='regular' style={styles.stepText}>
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
    color: '#232325',
    marginBottom: vs(8),
  },
  stepText: {
    color: '#45484b',
    lineHeight: vs(22),
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingRight: s(4),
  },
  bulletDot: {
    width: s(14),
    color: '#45484b',
    lineHeight: vs(22),
  },
});
