import React, { memo, useMemo } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

export type HomeOfferCardGridProps = {
  item: HomeSectionItem;
  onPress: () => void;
  testID: string;
};

const fallbackImage = require('@/assets/images/downloadImage.png');

export const HomeOfferCardGrid = memo(function HomeOfferCardGrid({
  item,
  onPress,
  testID,
}: HomeOfferCardGridProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const image = item.image as ImageSourcePropType | undefined;

  const frameStyle = useMemo(
    () => ({
      backgroundColor: colors.homeOfferGridImagePlaceholderBg,
      borderColor: colors.homeOfferGridImageBorder,
    }),
    [colors]
  );
  const priceText = item.priceText?.trim() ? item.priceText : '278 878';
  const currencyCode = item.currencyCode ?? 'сум';

  return (
    <Pressable accessibilityRole='button' testID={testID} onPress={onPress}>
      <View style={styles.cardGrid}>
        {image ? (
          <View style={[styles.imageFrame, frameStyle]}>
            <AppImage
              source={image ?? fallbackImage}
              containerStyle={styles.imageGrid}
              imageStyle={styles.imageGrid}
              contentFit='cover'
            />
          </View>
        ) : null}

        <View style={styles.content}>
          <View style={styles.priceClamp}>
            <Typography  weight='bold' style={styles.priceText} numberOfLines={1}>
              {priceText} {currencyCode}
            </Typography>
          </View>
          <View style={styles.titleClamp}>
            <Typography  weight='medium' style={styles.titleText} numberOfLines={2}>
              {item.title}
            </Typography>
          </View>
          <View style={styles.subtitleClamp}>
            <Typography
              weight='medium'
              numberOfLines={1}
              style={[styles.subtitleText, { color: colors.foregroundSubdued }]}
            >
              {item.subtitle}
            </Typography>
          </View>
        </View>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  cardGrid: {
    width: s(166),
    minHeight: vs(275),
  },
  imageGrid: {
    width: '100%',
    height: vs(190),
  },
  imageFrame: {
    borderRadius: s(5),
    overflow: 'hidden',
    height: vs(190),
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: vs(6),
    ...Platform.select({
      ios: {
        shadowColor: 'rgb(35, 35, 35)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2.5,
      },
      android: {
        elevation: 2,
      },
      default: {},
    }),
  },
  content: {
    paddingTop: vs(2),
  },
  priceClamp: {
    height: vs(20),
    overflow: 'hidden',
  },
  priceText: {
    fontSize: 12,
    lineHeight: vs(18),
  },
  titleClamp: {
    marginTop: vs(4),
    height: vs(36),
    overflow: 'hidden',
  },
  titleText: {
    fontSize: 12,
    lineHeight: vs(18),
  },
  subtitleClamp: {
    marginTop: vs(6),
    height: vs(16),
    overflow: 'hidden',
  },
  subtitleText: {
    fontSize: 12,
    lineHeight: vs(16),
  },
});
