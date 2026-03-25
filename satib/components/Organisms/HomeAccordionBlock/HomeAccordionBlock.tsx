import React, { memo } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import { Extrapolation, interpolate, useSharedValue } from 'react-native-reanimated';
import Carousel from 'react-native-reanimated-carousel';

import { HomeAccordionCard } from '@/components/Molecules/HomeAccordionCard/HomeAccordionCard';
import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard/HomeAccordionCard';
import { HomeSectionHeader } from '@/components/Molecules/HomeSectionHeader';
import { View } from '@/components/Themed';
import { vs } from '@/utils/scale';

export type HomeAccordionBlockProps = {
  title?: string;
  children?: React.ReactNode;
  items: HomeAccordionCardItem[];
  onPressItem: (item: HomeAccordionCardItem) => void;
};

const WIDTH_RATIO = [
  0.33,
  0.42,
  0.44,
]

const HEIGHT_RATIO = [
  0.7,
  0.84,
  1,
  0.84,
  0.7,
]
export const HomeAccordionBlock = memo(function HomeAccordionBlock({
  title,
  children,
  items,
  onPressItem,
}: HomeAccordionBlockProps) {
  const { width: screenWidth } = useWindowDimensions();
  const progress = useSharedValue(0);

  const slideWidth = Math.round(Math.max(120, Math.min(120, screenWidth * 0.62)));
  const slideHeight = vs(205);

  const scaleXFar = (WIDTH_RATIO[0] * screenWidth) / Math.max(1, slideWidth);
  const scaleXSide = (WIDTH_RATIO[1] * screenWidth) / Math.max(1, slideWidth);
  const scaleXCenter = (WIDTH_RATIO[2] * screenWidth) / Math.max(1, slideWidth);

  const data = items;

  if (data.length === 0) return null;

  return (
    <View style={styles.wrap} testID='home-accordion-block'>
      {title ? <HomeSectionHeader title={title} /> : null}
      <View style={styles.carouselClip}>
        <Carousel
          loop
          data={data}
          width={slideWidth}
          height={slideHeight}
          pagingEnabled
          mode='parallax'
          windowSize={11}
          style={[styles.carouselStyle, { width: screenWidth, overflow: 'visible', alignSelf: 'center' }]}
          modeConfig={{
            parallaxScrollingOffset: slideWidth * HEIGHT_RATIO[2],
            parallaxScrollingScale: 0.92,
          }}
          onProgressChange={progress}
          customAnimation={(value: number) => {
            'worklet';
            const edgeX = slideWidth * 0.65;

            const translateX = interpolate(
              value,
              [-2, -1, 0, 1, 2],
              [-2 * edgeX, -edgeX, 0, edgeX, 2 * edgeX],
              Extrapolation.CLAMP
            );

            const scaleX = interpolate(
              value,
              [-2, -1, 0, 1, 2],
              [scaleXFar, scaleXSide, scaleXCenter, scaleXSide, scaleXFar],
              Extrapolation.CLAMP
            );

            const scaleY = interpolate(
              value,
              [-2, -1, 0, 1, 2],
              [HEIGHT_RATIO[0], HEIGHT_RATIO[1], HEIGHT_RATIO[2], HEIGHT_RATIO[1], HEIGHT_RATIO[0]],
              Extrapolation.CLAMP
            );

            const zIndex = Math.round(
              interpolate(value, [-2, -1, 0, 1, 2], [1, 4, 10, 4, 1], Extrapolation.CLAMP)
            );

            return { transform: [{ translateX }, { scaleX }, { scaleY }], zIndex };
          }}
          renderItem={({ item }) => <HomeAccordionCard item={item} onPressItem={onPressItem} />}
        />
      </View>
      {children}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    marginTop: 12,
  },
  carouselClip: {
    marginTop: 8,
    overflow: 'visible',
  },
  carouselStyle: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

