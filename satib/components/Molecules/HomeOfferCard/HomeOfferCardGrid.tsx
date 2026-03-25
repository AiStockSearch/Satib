import React, { memo, useMemo } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { Dimensions, Platform, Pressable, StyleSheet, View } from 'react-native';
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
    <Pressable accessibilityRole='button' testID={testID} onPress={onPress} style={styles.cardGrid}>
      <View style={{ marginHorizontal: s(5), marginBottom: vs(10), 
        overflow: 'hidden',
        borderTopLeftRadius: s(8), borderTopRightRadius: s(8)
        }}>

        <View style={{ height: vs(190) }} />
        {image ? (
          <View style={[styles.imageFrame, frameStyle]}>
            <AppImage
              source={image ?? fallbackImage}
              containerStyle={{ flex: 1 }}
              imageStyle={{ flex: 1 }}
              contentFit='cover'
            />
          </View>
        ) : null}

        <View style={styles.content}>
          <View style={styles.priceClamp}>
            <Typography weight='bold' style={styles.priceText} numberOfLines={1}>
              {priceText} {currencyCode}
            </Typography>
          </View>
          <View style={styles.titleClamp}>
            <Typography weight='medium' style={styles.titleText} numberOfLines={2}>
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
    overflow: 'hidden',
    minHeight: vs(275),
    borderRadius: s(5),
    width: (Dimensions.get('window').width) / 2,
  },
  imageFrame: {
    borderRadius: s(5),
    zIndex: -1,
    height: vs(190),
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    marginHorizontal: -s(10),
  },
  content: {
    paddingTop: vs(2),
    paddingHorizontal: s(3),
    maxHeight: vs(79),
  },
  priceClamp: {
    height: vs(20),
    overflow: 'hidden',
  },
  priceText: {
    fontSize: 16,
    lineHeight: vs(18),
    letterSpacing: -0.6,
  },
  titleClamp: {
    minHeight: vs(36),
    overflow: 'hidden',
  },
  titleText: {
    fontSize: 14,
    letterSpacing: -0.6,
    lineHeight: vs(14),
  },
  subtitleClamp: {
    height: vs(16),
    overflow: 'hidden',
  },
  subtitleText: {
    fontSize: 12,
    lineHeight: vs(13),
  },
});
