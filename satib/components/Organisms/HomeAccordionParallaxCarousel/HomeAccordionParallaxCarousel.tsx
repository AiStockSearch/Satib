import React, { memo } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { Extrapolation, interpolate, useSharedValue } from 'react-native-reanimated';
import Carousel from 'react-native-reanimated-carousel';

import { HomeAccordionCard } from '@/components/Molecules/HomeAccordionCard';
import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard';
import { withRuntimeSafeBlock } from '@/core/runtime';
import { s, vs } from '@/utils/scale';

const WIDTH_RATIO = [0.42, 0.42, 0.42] as const;

const HEIGHT_RATIO = [0.65, 0.8, 1.1, 0.8, 0.65] as const;

export type HomeAccordionParallaxCarouselProps = {
  items: HomeAccordionCardItem[];
  onPressItem: (item: HomeAccordionCardItem) => void;
  testID?: string;
};

export const HOME_ACCORDION_PARALLAX_CAROUSEL_MIN_HEIGHT = vs(205);

const HomeAccordionParallaxCarouselBase = memo(function HomeAccordionParallaxCarousel({
  items,
  onPressItem,
  testID = 'home-accordion-parallax-carousel',
}: HomeAccordionParallaxCarouselProps) {
  const { width: screenWidth } = useWindowDimensions();
  const progress = useSharedValue(0);

  const slideWidth = s(115);
  const slideHeight = s(205);

  const scaleXFar = (WIDTH_RATIO[0] * screenWidth) / Math.max(1, slideWidth);
  const scaleXSide = (WIDTH_RATIO[1] * screenWidth) / Math.max(1, slideWidth);
  const scaleXCenter = (WIDTH_RATIO[2] * screenWidth) / Math.max(1, slideWidth);

  return (
    <View style={styles.carouselClip} testID={testID}>
      <Carousel
        loop
        data={items}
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
  );
});

export const HomeAccordionParallaxCarousel = withRuntimeSafeBlock(HomeAccordionParallaxCarouselBase, {
  blockName: 'HomeAccordionParallaxCarousel',
});

const styles = StyleSheet.create({
  carouselClip: {
    marginTop: s(8),
    overflow: 'visible',
  },
  carouselStyle: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
