import React, { memo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { AppImageBackground } from '@/components/Molecules/AppImage';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { MARKETING_ABOUT_BG } from '@/constants/favorites';
import { CtaButton } from '@/components/Molecules/CtaButton';

export type MarketingAboutBlockProps = {
  pill: string;
  title: string;
  description: string;
  ctaLabel: string;
  onPressCta: () => void;
};

const useCustomStyles = () => {
  return React.useMemo(() => {
    return StyleSheet.create({
      imageStyle:{
        width: '100%',
        height: 500,
        borderRadius: ms(10),
      },
      root: {
        position: 'relative',
        overflow: 'hidden',
        alignItems: 'center',
      },
      pill: {
        paddingHorizontal: s(10),
        paddingVertical: vs(6),
        borderRadius: ms(999),
      },
      pillText: {
        opacity: 0.72,
        fontSize: ms(12),
        lineHeight: vs(12),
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
        borderRadius: ms(14),
        minWidth: s(210),
        height: s(40),
        alignItems: 'center',
        justifyContent: 'center',
      },
      ctaText: {
        fontWeight: '700',
        fontSize: ms(14),
        lineHeight: vs(16),
      },
      pillWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
      },
    });
  },[]);
};

export const MarketingAboutBlock = memo(function MarketingAboutBlock({
  pill,
  title,
  description,
  ctaLabel,
  onPressCta,
}: MarketingAboutBlockProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  const styles = useCustomStyles();
  try {
    const [pillLines, setPillLines] = React.useState(1);
    const handlePressPill = () => {
      setPillLines(pillLines === 1 ? 2 : 1);
    };

    return (
      <AppImageBackground
        source={MARKETING_ABOUT_BG}
        imageStyle={styles.imageStyle}
        style={[
          styles.root,
          styles.imageStyle,
        ]}
      >
        <View>
          <View style={styles.pillWrapper}>
            <TouchableOpacity onPress={handlePressPill} style={[styles.pill, { backgroundColor: colors.marketingAboutPillBg }]}>
              <Typography
                numberOfLines={pillLines === 1 ? 1 : undefined}
                weight='medium' style={styles.pillText}>
                {pill}
              </Typography>
            </TouchableOpacity>
          </View>

          <Typography weight='bold' style={styles.title}>
            {title}
          </Typography>

          <Typography style={styles.description}>
            {description}
          </Typography>

          <CtaButton label={ctaLabel} onPress={onPressCta} size='s' variant='successSolid' />
        </View>

      </AppImageBackground>
    );
  } catch (error) {
    pill = 'О компании';
    title = 'Ваша надежная платформа\nдля размещения и поиска\nобъявлений!';
    description = 'Satib — это место, где вы можете найти все, что вам нужно, и предложить свои товары и услуги другим.';
    ctaLabel = 'К покупкам';
    onPressCta = () => undefined;
    return (
      <AppImageBackground
        source={MARKETING_ABOUT_BG}
        style={[styles.root, { backgroundColor: colors.marketingAboutSurface }]}
        contentFit='cover'
      >
        <TouchableOpacity style={[styles.pill, { backgroundColor: colors.marketingAboutPillBg }]}>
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

        <CtaButton label={ctaLabel} onPress={onPressCta} size='m' variant='successSolid' />
      </AppImageBackground>
    );
  }
});



const styles = StyleSheet.create({
  root: {
    position: 'relative',
    overflow: 'hidden',
    // paddingHorizontal: s(25),
    // paddingTop: vs(25),
    // paddingBottom: vs(105),
    alignItems: 'center',
  },
  pill: {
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
    borderRadius: ms(14),
    minWidth: s(210),
    height: s(40),
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    fontWeight: '700',
    fontSize: ms(14),
    lineHeight: vs(16),
  },
});

