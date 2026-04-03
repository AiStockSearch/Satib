import React from 'react';
import { vs } from 'react-native-size-matters';

import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard';
import { HOME_OFFER_CARD_FEATURED_DESIGN_H } from '@/components/Molecules/HomeOfferCard/HomeOfferCardFeatured.styles';
import { HomeAccordionBlock } from '@/components/Organisms/HomeAccordionBlock';
import { HOME_ACCORDION_PARALLAX_CAROUSEL_MIN_HEIGHT } from '@/components/Organisms/HomeAccordionParallaxCarousel/HomeAccordionParallaxCarousel';
import { HomeFeaturedHorizontal } from '@/components/Organisms/HomeFeaturedHorizontal';
import { HomeRecommendationsGrid } from '@/components/Organisms/HomeRecommendationsGrid';
import { HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT } from '@/components/Organisms/HomeRecommendationsGrid/HomeRecommendationsGrid';
import { HomeSubcategoriesAnimatedBlockConnected } from '@/components/Organisms/HomeSubcategoriesAnimatedBlock';
import type { HomeCategory, HomeSectionItem, HomeViewModel } from '@/screens/Home/Home.types';
import { createResilientShellRenderer } from '@/screens/_shared/createResilientShellRenderer';

import type { BlocksSectionListRenderers } from '@/components/Organisms/BlocksSectionList';
import { HOME_HEADER_CHROME_FG } from '@/screens/Home/constants/homeChrome';
import type { HomeBlocksStatusMap } from '@/screens/Home/Home.types';

import type { HomeBlockKind } from '@/screens/Home/homeBlocksConfig';

export type CreateHomeBlocksRenderersParams = {
  vm: HomeViewModel;
  status: HomeBlocksStatusMap;
  onPressCategory: (category: HomeCategory) => void;
  onPressItem: (item: HomeSectionItem) => void;
};

export function createHomeBlocksRenderers({
  vm,
  status,
  onPressCategory,
  onPressItem,
}: CreateHomeBlocksRenderersParams): BlocksSectionListRenderers<HomeBlockKind> {
  const accordionItems: HomeAccordionCardItem[] = vm.accordionItems.map((item) => ({
    ...item,
    image: Array.isArray(item.image) ? item.image[0] : item.image,
  }));

  return {
    subcategories: () => (
      <HomeSubcategoriesAnimatedBlockConnected
        categories={vm.categories}
        status={status.subcategories}
        onPressCategory={onPressCategory}
        loaderColor={HOME_HEADER_CHROME_FG}
      />
    ),
    accordion: createResilientShellRenderer({
      blockId: 'home-block-accordion',
      loaderColor: HOME_HEADER_CHROME_FG,
      loadingMinHeight: HOME_ACCORDION_PARALLAX_CAROUSEL_MIN_HEIGHT,
      status: {
        isLoading: status.accordion.isLoading,
        isError: status.accordion.isError,
        isEmpty: status.accordion.isEmpty || vm.accordionItems.length === 0,
      },
      renderContent: () => (
          <HomeAccordionBlock
            title={vm.accordionTitle}
            items={accordionItems}
            onPressItem={(card: HomeAccordionCardItem) => onPressItem({ ...card, priceText: '' })}
          />
        ),
    }),
    featured: createResilientShellRenderer({
      blockId: 'home-block-featured',
      loaderColor: HOME_HEADER_CHROME_FG,
      loadingMinHeight: vs(HOME_OFFER_CARD_FEATURED_DESIGN_H),
      status: status.featured,
      renderContent: () => <HomeFeaturedHorizontal items={vm.featuredItems} onPressItem={onPressItem} />,
    }),
    recommendations: createResilientShellRenderer({
      blockId: 'home-block-recommendations',
      loaderColor: HOME_HEADER_CHROME_FG,
      loadingMinHeight: HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT,
      status: {
        isLoading: status.recommendations.isLoading && vm.recommendationsItems.length === 0,
        isError: status.recommendations.isError,
        isEmpty: status.recommendations.isEmpty,
      },
      renderContent: () => (
          <HomeRecommendationsGrid title={vm.recommendationsTitle} items={vm.recommendationsItems} onPressItem={onPressItem} />
        ),
    }),
  };
}

