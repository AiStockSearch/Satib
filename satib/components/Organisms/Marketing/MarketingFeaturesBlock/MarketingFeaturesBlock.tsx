import React, { memo } from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';
import { MARKETING_FEATURES_IMAGES } from './MarketingFeaturesBlock.assets';

export type MarketingFeaturesBlockProps = {
  title: string;
  items: Array<{ title: string; description: string }>;
};

export const MarketingFeaturesBlock = memo(function MarketingFeaturesBlock({
  title,
  items,
}: MarketingFeaturesBlockProps) {
  return (
    <View style={styles.root}>
      <Typography variant='heading2' weight='bold' style={styles.title}>
        {title}
      </Typography>

      <View style={styles.stack}>
        {items.map((it, index) => (
          <ImageBackground
            key={`${it.title}-${index}`}
            source={MARKETING_FEATURES_IMAGES[index % MARKETING_FEATURES_IMAGES.length]}
            style={styles.card}
          >
            <View style={styles.cardContent}>
              <Typography variant='body' weight='bold' style={styles.cardTitle}>
                {it.title}
              </Typography>
              <Typography variant='caption' style={styles.cardDesc}>
                {it.description}
              </Typography>
            </View>
          </ImageBackground>
        ))}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    marginTop: vs(16),
    marginHorizontal: ms(16),
  },
  title: {
    textAlign: 'center',
    opacity: 0.85,
    marginBottom: vs(12),
  },
  stack: {
    gap: vs(12),
  },
  card: {
    borderRadius: ms(18),
    overflow: 'hidden',
    height: s(290),
  },
  cardContent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    padding: s(16),
  },
  cardTitle: {
    textAlign: 'center',
    marginTop: vs(14),
  },
  cardDesc: {
    textAlign: 'center',
    opacity: 0.65,
    marginTop: vs(6),
    paddingHorizontal: s(18),
    lineHeight: vs(18),
  },
});

