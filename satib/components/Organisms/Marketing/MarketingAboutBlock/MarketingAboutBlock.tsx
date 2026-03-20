import React, { memo } from 'react';
import { ImageBackground, Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';
import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';
import { MARKETING_ABOUT_BG } from './MarketingAboutBlock.assets';

export type MarketingAboutBlockProps = {
  pill: string;
  title: string;
  description: string;
  ctaLabel: string;
  onPressCta: () => void;
};

export const MarketingAboutBlock = memo(function MarketingAboutBlock({
  pill,
  title,
  description,
  ctaLabel,
  onPressCta,
}: MarketingAboutBlockProps) {
  return (
    <ImageBackground source={MARKETING_ABOUT_BG} style={styles.root}>
      <View style={styles.pill}>
        <Typography variant='caption' weight='medium' style={styles.pillText}>
          {pill}
        </Typography>
      </View>

      <Typography variant='heading2' weight='bold' style={styles.title}>
        {title}
      </Typography>

      <Typography variant='button' style={styles.description}>
        {description}
      </Typography>

      <Pressable accessibilityRole='button' onPress={onPressCta} style={styles.cta}>
        <Text style={styles.ctaText}>{ctaLabel}</Text>
      </Pressable>
    </ImageBackground>
  );
});

const styles = StyleSheet.create({
  root: {
    paddingHorizontal: s(18),
    paddingTop: vs(20),
    paddingBottom: vs(22),
    backgroundColor: '#EAF7F3',
    alignItems: 'center',
  },
  pill: {
    backgroundColor: 'rgba(242,246,249,0.72)',
    paddingHorizontal: s(16),
    paddingVertical: vs(8),
    borderRadius: ms(999),
  },
  pillText: {
    opacity: 0.72,
    fontSize: ms(10),
    lineHeight: vs(10),
  },
  title: {
    textAlign: 'center',
    marginTop: vs(18),
    fontSize: ms(20),
    lineHeight: vs(20),
  },
  description: {
    textAlign: 'center',
    marginTop: vs(18),
    opacity: 0.7,
    fontSize: ms(12),
    lineHeight: vs(14),
  },
  cta: {
    marginTop: vs(22),
    backgroundColor: '#6EC684',
    borderRadius: ms(14),
    minWidth: s(210),
    height: s(40),
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: ms(14),
    lineHeight: vs(16),
  },
});

