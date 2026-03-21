import React, { memo } from 'react';
import { ImageBackground, StyleSheet, TouchableOpacity, View } from 'react-native';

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


const ButtonAbout = memo(function ButtonAbout({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return <TouchableOpacity accessibilityRole='button'
    testID='button-about'

    onPress={onPress} style={styles.cta}>
    <Typography variant='caption' weight='semibold' style={styles.ctaText}>
      {label}
    </Typography>
  </TouchableOpacity>
});


export const MarketingAboutBlock = memo(function MarketingAboutBlock({
  pill,
  title,
  description,
  ctaLabel,
  onPressCta,
}: MarketingAboutBlockProps) {
  try {
    const [pillLines, setPillLines] = React.useState(1);
    const handlePressPill = () => {
      setPillLines(pillLines === 1 ? 2 : 1);
    };

    return (
      <ImageBackground source={MARKETING_ABOUT_BG} style={styles.root}>
        <TouchableOpacity onPress={handlePressPill} style={styles.pill}>
          <Typography
            numberOfLines={pillLines === 1 ? 1 : undefined}
            variant='caption' weight='medium' style={styles.pillText}>
            {pill}
          </Typography>
        </TouchableOpacity>

        <Typography variant='heading2' weight='bold' style={styles.title}>
          {title}
        </Typography>

        <Typography variant='button' style={styles.description}>
          {description}
        </Typography>

        <ButtonAbout label={ctaLabel} onPress={onPressCta} />
      </ImageBackground>
    );
  } catch (error) {
    pill='О компании';
    title='Ваша надежная платформа\nдля размещения и поиска\nобъявлений!';
    description='Satib — это место, где вы можете найти все, что вам нужно, и предложить свои товары и услуги другим.';
    ctaLabel='К покупкам';
    onPressCta=()=>undefined;
    return (
      <ImageBackground source={MARKETING_ABOUT_BG} style={styles.root}>
        <TouchableOpacity style={styles.pill}>
          <Typography
            variant='caption'
            weight='medium'
            style={styles.pillText}
            >
            {pill}
          </Typography>
        </TouchableOpacity>

        <Typography variant='heading2' weight='bold' style={styles.title}>
          {title}
        </Typography>

        <Typography variant='button' style={styles.description}>
          {description}
        </Typography>

        <ButtonAbout label={ctaLabel} onPress={onPressCta} />
      </ImageBackground>
    );
  }
});



const styles = StyleSheet.create({
  root: {
    paddingHorizontal: s(25),
    paddingTop: vs(25),
    paddingBottom: vs(105),
    backgroundColor: '#EAF7F3',
    alignItems: 'center',
  },
  pill: {
    backgroundColor: 'rgba(242,246,249,0.72)',
    paddingHorizontal: s(20),
    paddingVertical: vs(8),
    borderRadius: ms(999),
  },
  pillText: {
    opacity: 0.72,
    fontSize: ms(10),
    lineHeight: vs(10),
    textAlign: 'center',
  },
  title: {
    textAlign: 'center',
    marginTop: vs(18),
    fontSize: ms(20),
    lineHeight: vs(22),
  },
  description: {
    textAlign: 'center',
    marginTop: vs(20),
    marginBottom: vs(25),
    opacity: 0.7,
    fontSize: ms(14),
    lineHeight: vs(16),
  },
  cta: {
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

