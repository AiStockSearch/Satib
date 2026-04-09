import React from 'react';
import { vs } from 'react-native-size-matters';
import { TouchableOpacity, View } from 'react-native';
import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard';
import { HOME_OFFER_CARD_FEATURED_DESIGN_H } from '@/components/Molecules/HomeOfferCard/HomeOfferCardFeatured.styles';
import { HomeAccordionBlock } from '@/components/Organisms/HomeAccordionBlock';
import { HOME_ACCORDION_PARALLAX_CAROUSEL_MIN_HEIGHT } from '@/components/Organisms/HomeAccordionParallaxCarousel/HomeAccordionParallaxCarousel';
import { HomeFeaturedHorizontal } from '@/components/Organisms/HomeFeaturedHorizontal';
import { HomeRecommendationsGrid } from '@/components/Organisms/HomeRecommendationsGrid';
import { HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT } from '@/components/Organisms/HomeRecommendationsGrid/homeRecommendationsGrid.constants';
import { HomeSubcategoriesAnimatedBlockConnected } from '@/components/Organisms/HomeSubcategoriesAnimatedBlock';
import { createResilientShellRenderer } from '@/screens/_shared/createResilientShellRenderer';
import type { BlocksSectionListRenderers } from '@/components/Organisms/BlocksSectionList';
import { Typography } from '@/components/Typography';
import { HOME_HEADER_CHROME_FG } from '@/constants/homeHeaderChrome';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { SvgXml } from 'react-native-svg';

import { HOME_BLOCK_IDS, type HomeBlockKind } from '../../homeBlocksConfig';
import { homeBlocksRenderersStyles } from './HomeBlocksRenderers.styles';
import type { CreateHomeBlocksRenderersParams } from './HomeBlocksRenderers.types';
import { filterSvg, sortSvg } from './sortSvg';

const backSvg = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/w3.org/2000/svg">
<path d="M15.8333 10H4.16667" stroke="#45484B" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10 15.8333L4.16667 10L10 4.16667" stroke="#45484B" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`

export function createHomeBlocksRenderers({
  vm,
  status,
  navigation,
  subcategoriesSectionTitle,
  subcategoriesToolbarCopy,
  recommendationsEmptyCopy,
  onPressCategory,
  onPressItem,
  onPressSortToolbar,
  onPressFiltersToolbar,
}: CreateHomeBlocksRenderersParams): BlocksSectionListRenderers<HomeBlockKind> {
  const accordionItems: HomeAccordionCardItem[] = vm.accordionItems.map((item) => ({
    ...item,
    image: Array.isArray(item.image) ? item.image[0] : item.image,
  }));

  return {
    subcategories: () => (
      <View>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'flex-start' }}>
          <TouchableOpacity style={{flexDirection:'row',justifyContent:'flex-start'}} onPress={navigation.goBack}>
            <SvgXml xml={backSvg} width={vs(20)} height={vs(20)} style={{ marginTop: vs(4), marginLeft: vs(10) }} />
            <View style={{ flex: 1 }}>
              <Typography variant='title' weight='semibold' style={homeBlocksRenderersStyles.subcategoriesHeading}>
                {subcategoriesSectionTitle}
              </Typography>
            </View>
          </TouchableOpacity>
        </View>
        <HomeSubcategoriesAnimatedBlockConnected
          categories={vm.categories}
          status={status.subcategories}
          onPressCategory={onPressCategory}
          loaderColor={HOME_HEADER_CHROME_FG}
        />
      </View>
    ),
    accordion: createResilientShellRenderer({
      blockId: HOME_BLOCK_IDS.accordion,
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
      blockId: HOME_BLOCK_IDS.featured,
      loaderColor: HOME_HEADER_CHROME_FG,
      loadingMinHeight: vs(HOME_OFFER_CARD_FEATURED_DESIGN_H),
      status: status.featured,
      renderContent: () => (
        <View>
          <View style={homeBlocksRenderersStyles.featuredToolbar}>
            <CtaButton
              label={subcategoriesToolbarCopy.sort}
              size='s'
              leftSlot={<SvgXml xml={sortSvg} />}
              variant='whiteSolid'
              flex
              onPress={onPressSortToolbar}
              testID='home-subcategories-sort-button'
            />
            <CtaButton
              label={subcategoriesToolbarCopy.filters}
              size='s'
              leftSlot={<SvgXml xml={filterSvg} />}
              variant='neutralSolid'
              flex
              onPress={onPressFiltersToolbar}
              testID='home-subcategories-filters-button'
            />
          </View>
          <HomeFeaturedHorizontal items={vm.featuredItems} onPressItem={onPressItem} />
        </View>
      ),
    }),
    recommendations: createResilientShellRenderer({
      blockId: HOME_BLOCK_IDS.recommendations,
      loaderColor: HOME_HEADER_CHROME_FG,
      loadingMinHeight: HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT,
      status: {
        isLoading: status.recommendations.isLoading && vm.recommendationsItems.length === 0,
        isError: status.recommendations.isError,
        isEmpty: status.recommendations.isEmpty,
      },
      emptyPolicy: 'render',
      renderEmpty: () => (
        <HomeRecommendationsGrid
          title={vm.recommendationsTitle}
          items={[]}
          onPressItem={onPressItem}
          emptyText={recommendationsEmptyCopy.text}
          emptyDescription={recommendationsEmptyCopy.description}
        />
      ),
      renderContent: () => (
        <HomeRecommendationsGrid
          title={vm.recommendationsTitle}
          items={vm.recommendationsItems}
          onPressItem={onPressItem}
        />
      ),
    }),
  };
}
