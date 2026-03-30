import React from 'react';
import { LayoutAnimation, Platform, StyleSheet, UIManager, View } from 'react-native';

import { HomeBlockLoadingState } from '@/components/Organisms/HomeBlockLoadingState';
import { HomeSubcategoriesHorizontalGridCarousel } from '@/components/Organisms/HomeSubcategoriesHorizontalGridCarousel';
import type { HomeCategory } from '@/screens/Home/Home.types';
import {
  SUBCATEGORIES_CAROUSEL_MIN_HEIGHT,
  SUBCATEGORIES_CAROUSEL_SINGLE_HEIGHT,
  SUBCATEGORIES_CAROUSEL_DOTS_HEIGHT,
  SUBCATEGORIES_CAROUSEL_TOP_SPACING,
  SUBCATEGORIES_ITEMS_PER_PAGE,
} from '@/components/Organisms/HomeSubcategoriesHorizontalGridCarousel/HomeSubcategoriesHorizontalGridCarousel.utils';

export type HomeSubcategoriesAnimatedBlockStatus = {
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
};

export type HomeSubcategoriesAnimatedBlockProps = {
  categories: HomeCategory[];
  status: HomeSubcategoriesAnimatedBlockStatus;
  onPressCategory: (category: HomeCategory) => void;
  loaderColor: string;
  testID?: string;
};

export function HomeSubcategoriesAnimatedBlock({
  categories,
  status,
  onPressCategory,
  loaderColor,
  testID = 'home-subcategories-animated-block',
}: HomeSubcategoriesAnimatedBlockProps) {
  const subcategoriesTarget = React.useMemo(() => {
    const isHidden = status.isError || status.isEmpty;
    if (isHidden) return { height: 0, marginTop: 0 };

    if (status.isLoading) {
      return { height: SUBCATEGORIES_CAROUSEL_MIN_HEIGHT, marginTop: SUBCATEGORIES_CAROUSEL_TOP_SPACING };
    }

    const count = categories.length;
    const baseHeight = count <= 2 ? SUBCATEGORIES_CAROUSEL_SINGLE_HEIGHT : SUBCATEGORIES_CAROUSEL_MIN_HEIGHT;
    const dotsHeight = count > SUBCATEGORIES_ITEMS_PER_PAGE ? SUBCATEGORIES_CAROUSEL_DOTS_HEIGHT : 0;
    const height = baseHeight + dotsHeight;
    return { height, marginTop: SUBCATEGORIES_CAROUSEL_TOP_SPACING };
  }, [categories.length, status.isEmpty, status.isError, status.isLoading]);

  React.useEffect(() => {
    if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
      UIManager.setLayoutAnimationEnabledExperimental(true);
    }
  }, []);

  const [applied, setApplied] = React.useState(subcategoriesTarget);

  React.useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setApplied(subcategoriesTarget);
  }, [subcategoriesTarget.height, subcategoriesTarget.marginTop]);

  return (
    <View
      testID={testID}
      style={[styles.container, { height: applied.height, marginTop: applied.marginTop }]}
    >
      {status.isLoading ? (
        <HomeBlockLoadingState
          testID='home-block-categories-loading'
          color={loaderColor}
          height={SUBCATEGORIES_CAROUSEL_MIN_HEIGHT}
        />
      ) : status.isError || status.isEmpty ? null : (
        <HomeSubcategoriesHorizontalGridCarousel categories={categories} onPressCategory={onPressCategory} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});

