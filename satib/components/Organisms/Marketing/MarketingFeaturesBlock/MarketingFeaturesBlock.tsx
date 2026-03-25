import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppImageBackground } from '@/components/Molecules/AppImage';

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
          <AppImageBackground
            key={`${it.title}-${index}`}
            source={MARKETING_FEATURES_IMAGES[index % MARKETING_FEATURES_IMAGES.length]}
            style={styles.card}
            contentFit='cover'
          >
            <View style={styles.cardContent}>
              <View style={{
                width: s(260),
                paddingHorizontal: 'auto',
                gap: vs(8),
                marginTop: vs(30),
              }}>
                <Typography variant='body' weight='bold' style={styles.cardTitle}>
                  {it.title}
                </Typography>
                <Typography variant='caption' style={styles.cardDesc}>
                  {it.description}
                </Typography>
              </View>
            </View>
          </AppImageBackground>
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
    marginBottom: vs(20),
    marginTop: vs(20),
    letterSpacing: -0.6,
    paddingHorizontal: s(20),
  },
  stack: {
    gap: vs(8),
  },
  card: {
    borderRadius: ms(18),
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    height: s(290),
  },
  cardContent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    textAlign: 'center',
    fontSize: ms(16),
    lineHeight: vs(18),
    letterSpacing: 0.6,
  },
  cardDesc: {
    textAlign: 'center',
    opacity: 0.65,
    fontSize: ms(14),
    lineHeight: vs(16),
    letterSpacing: -0.6,
  },
});

