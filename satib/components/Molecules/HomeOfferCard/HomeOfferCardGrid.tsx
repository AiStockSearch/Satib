import React, { memo, useMemo } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { Pressable, StyleSheet, View } from 'react-native';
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

  return (
    <Pressable accessibilityRole='button' testID={testID} onPress={onPress}>
      <View style={[styles.cardGrid]}>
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
              {item.priceText || '0.00'} {item.currencyCode || 'сум'}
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
    width: '100%',
    borderRadius: s(14),
    marginBottom: vs(12),
  },
  imageGrid: {
    width: '100%',
    height: vs(164),
  },
  imageFrame: {
    borderRadius: 8,
    overflow: 'hidden',
    height: vs(164),
    borderWidth: 1,
    marginBottom: vs(8),
  },
  content: {
    // paddingVertical: vs(12),
  },
  priceClamp: {
    height: vs(18),
    overflow: 'hidden',
  },
  priceText: {
    flex: 1,
    fontSize: 16,
    lineHeight: vs(16),
  },
  titleClamp: {
    height: vs(28),
    overflow: 'hidden',
    fontSize: 13,
    lineHeight: vs(13),
  },
  titleText: {
    flex: 1,
    fontSize: 13,
    lineHeight: vs(13),
  },
  subtitleClamp: {
    height: vs(14),
    top: -4,
    overflow: 'hidden',
  },
  subtitleText: {
    flex: 1,
    fontSize: 12,
    lineHeight: vs(12),
  },
});
