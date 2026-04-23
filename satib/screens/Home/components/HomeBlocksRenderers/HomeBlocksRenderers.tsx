// import React from 'react';
// import { vs } from 'react-native-size-matters';

// import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard';
// import { HOME_OFFER_CARD_FEATURED_DESIGN_H } from '@/components/Molecules/HomeOfferCard/HomeOfferCardFeatured.styles';
// import { HomeAccordionBlock } from '@/components/Organisms/HomeAccordionBlock';
// import { HOME_ACCORDION_PARALLAX_CAROUSEL_MIN_HEIGHT } from '@/components/Organisms/HomeAccordionParallaxCarousel/HomeAccordionParallaxCarousel';
// import { HomeFeaturedHorizontal } from '@/components/Organisms/HomeFeaturedHorizontal';
import { HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT } from '@/components/Organisms/HomeRecommendationsGrid/homeRecommendationsGrid.constants';
import { createResilientShellRenderer } from '@/screens/_shared/createResilientShellRenderer';

import type { BlocksSectionListRenderers } from '@/components/Organisms/BlocksSectionList';
import { HOME_HEADER_CHROME_FG } from '@/constants/homeHeaderChrome';
import type { CreateHomeBlocksRenderersParams } from './HomeBlocksRenderers.types';

import { HOME_BLOCK_IDS, type HomeBlockKind } from '@/screens/Home/homeBlocksConfig';
import { SubcategoriesBlockWrapper } from './SubcategoriesBlockWrapper';
import { RecommendationsBlockWrapper } from './RecommendationsBlockWrapper';

export function createHomeBlocksRenderers({
  vm,
  status,
  onPressCategory,
  onPressItem,
  recommendationsFavorite,
  // featuredMarketingPlaceholder,
}: CreateHomeBlocksRenderersParams): BlocksSectionListRenderers<HomeBlockKind> {
  // const accordionItems: HomeAccordionCardItem[] = vm.accordionItems.map((item) => ({
  //   ...item,
  //   image: Array.isArray(item.image) ? item.image[0] : item.image,
  // }));

  return {
    subcategories: () => {
      return(
      <SubcategoriesBlockWrapper
        categories={vm.categories}
        status={status.subcategories}
        onPressCategory={onPressCategory}
        loaderColor={HOME_HEADER_CHROME_FG}
      />
    )},
    // accordion: createResilientShellRenderer({
    //   blockId: HOME_BLOCK_IDS.accordion,
    //   loaderColor: HOME_HEADER_CHROME_FG,
    //   loadingMinHeight: HOME_ACCORDION_PARALLAX_CAROUSEL_MIN_HEIGHT,
    //   status: {
    //     isLoading: status.accordion.isLoading,
    //     isError: status.accordion.isError,
    //     isEmpty: status.accordion.isEmpty || vm.accordionItems.length === 0,
    //   },
    //   renderContent: () => (
    //       <HomeAccordionBlock
    //         title={vm.accordionTitle}
    //         items={accordionItems}
    //         onPressItem={(card: HomeAccordionCardItem) => onPressItem({ ...card, priceText: '' })}
    //       />
    //     ),
    // }),
    // featured: createResilientShellRenderer({
    //   blockId: HOME_BLOCK_IDS.featured,
    //   loaderColor: HOME_HEADER_CHROME_FG,
    //   loadingMinHeight: vs(HOME_OFFER_CARD_FEATURED_DESIGN_H),
    //   status: status.featured,
    //   emptyPolicy: 'render',
    //   renderEmpty: () => (
    //     <HomeFeaturedHorizontal items={[featuredMarketingPlaceholder]} onPressItem={onPressItem} />
    //   ),
    //   renderContent: () => <HomeFeaturedHorizontal items={vm.featuredItems} onPressItem={onPressItem} />,
    // }),
    recommendations: createResilientShellRenderer({
      blockId: HOME_BLOCK_IDS.recommendations,
      loaderColor: HOME_HEADER_CHROME_FG,
      loadingMinHeight: HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT,
      status: {
        isLoading: status.recommendations.isLoading && vm.recommendationsItems.length === 0,
        isError: status.recommendations.isError,
        isEmpty: status.recommendations.isEmpty,
      },
      renderContent: () => (
          <RecommendationsBlockWrapper
            title={vm.recommendationsTitle}
            items={vm.recommendationsItems}
            onPressItem={onPressItem}
            recommendationsFavorite={recommendationsFavorite}
            status={{
              isLoading: status.recommendations.isLoading,
              isError: status.recommendations.isError,
              isEmpty: status.recommendations.isEmpty,
            }}
          />
        ),
    }),
    accordion: () => null,
    featured: () => null,
    reels: () => null,
    promoSlot: () => null,
  };
}

