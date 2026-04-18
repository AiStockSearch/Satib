import { CtaButton } from '@/components/Molecules/CtaButton';
import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard';
import { HOME_OFFER_CARD_FEATURED_DESIGN_H } from '@/components/Molecules/HomeOfferCard/HomeOfferCardFeatured.styles';
import type { BlocksSectionListRenderers } from '@/components/Organisms/BlocksSectionList';
import { HomeAccordionBlock } from '@/components/Organisms/HomeAccordionBlock';
import { HOME_ACCORDION_PARALLAX_CAROUSEL_MIN_HEIGHT } from '@/components/Organisms/HomeAccordionParallaxCarousel/HomeAccordionParallaxCarousel';
import { HomeRecommendationsGrid } from '@/components/Organisms/HomeRecommendationsGrid';
import { HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT } from '@/components/Organisms/HomeRecommendationsGrid/homeRecommendationsGrid.constants';
import { HomeSubcategoriesAnimatedBlockConnected } from '@/components/Organisms/HomeSubcategoriesAnimatedBlock';
import { HOME_HEADER_CHROME_FG } from '@/constants/homeHeaderChrome';
import { createResilientShellRenderer } from '@/screens/_shared/createResilientShellRenderer';
import { vs } from '@/utils/scale';
import { t } from '@lingui/macro';
import { View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { HomeSectionHeader } from '@/components/Molecules/HomeSectionHeader';
import { homeSectionRowKey } from '../../HomeSubcategories.types';
import { HOME_BLOCK_IDS, type HomeBlockKind } from '../../homeBlocksConfig';
import { homeBlocksRenderersStyles } from './HomeBlocksRenderers.styles';
import type { CreateHomeBlocksRenderersParams } from './HomeBlocksRenderers.types';
import { SortToolbarActiveDot } from './SortToolbarActiveDot';
import { filterSvg, sortSvg } from './sortSvg';

export function createHomeBlocksRenderers({
  vm,
  status,
  subcategoriesSectionTitle,
  subcategoriesToolbarCopy,
  recommendationsEmptyCopy,
  onPressCategory,
  onPressItem,
  onPressShowOnMap,
  onPressSortToolbar,
  onPressFiltersToolbar,
  sortToolbarActive,
  recommendationsFavorite,
}: CreateHomeBlocksRenderersParams): BlocksSectionListRenderers<HomeBlockKind> {
  const accordionItems: HomeAccordionCardItem[] = vm.accordionItems.map((item) => ({
    ...item,
    image: Array.isArray(item.image) ? item.image[0] : item.image,
  }));

  const accordionRenderer =
    accordionItems.length > 0
      ? createResilientShellRenderer({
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
            onPressItem={(card: HomeAccordionCardItem) => {
              const rowKey = card.listRowKey ?? card.id;
              const original =
                vm.accordionItems.find((it) => homeSectionRowKey(it) === rowKey) ??
                vm.accordionItems.find((it) => it.id === card.id);
              if (original) {
                onPressItem(original);
              }
            }}
          />
        ),
      })
      : () => null;

  return {
    subcategories: () => {
      if (vm.categories.length === 0) {
        return (
          <View style={{ paddingTop: 20 }}>
            <HomeSectionHeader title={subcategoriesSectionTitle} />
            <View style={{ marginHorizontal: vs(14), justifyContent: 'center', alignItems: 'center' }}>
              <CtaButton
                label={t`Показать на карте`}
                size='s'
                variant='successSolid'
                testID='home-subcategories-show-on-map-button'
                onPress={onPressShowOnMap}
              />
            </View>
          </View>

        )
      }
      return (
        <>
        
        <View style={{ paddingTop: 20 }}>
          <HomeSectionHeader title={subcategoriesSectionTitle} />
          <HomeSubcategoriesAnimatedBlockConnected
            categories={vm.categories}
            status={status.subcategories}
            onPressCategory={onPressCategory}
            loaderColor={HOME_HEADER_CHROME_FG}
            />
        </View>
        <View style={homeBlocksRenderersStyles.featuredToolbarWrap}>
          <View style={homeBlocksRenderersStyles.featuredToolbar}>
            <View style={homeBlocksRenderersStyles.sortButtonWrap}>
              <CtaButton
                label={subcategoriesToolbarCopy.sort}
                size='s'
                leftSlot={<SvgXml xml={sortSvg} />}
                variant='tertiarySolid'
                flex
                onPress={onPressSortToolbar}
                testID='home-subcategories-sort-button'
              />
              {sortToolbarActive ? <SortToolbarActiveDot /> : null}
            </View>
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
        </View>
            </>
      )
    },
    accordion: accordionRenderer,
    featured: createResilientShellRenderer({
      blockId: HOME_BLOCK_IDS.featured,
      loaderColor: HOME_HEADER_CHROME_FG,
      loadingMinHeight: vs(HOME_OFFER_CARD_FEATURED_DESIGN_H),
      status: status.featured,
      renderContent: () => (
        <View style={homeBlocksRenderersStyles.featuredToolbarWrap}>
          <View style={homeBlocksRenderersStyles.featuredToolbar}>
            <View style={homeBlocksRenderersStyles.sortButtonWrap}>
              <CtaButton
                label={subcategoriesToolbarCopy.sort}
                size='s'
                leftSlot={<SvgXml xml={sortSvg} />}
                variant='tertiarySolid'
                flex
                onPress={onPressSortToolbar}
                testID='home-subcategories-sort-button'
              />
              {sortToolbarActive ? <SortToolbarActiveDot /> : null}
            </View>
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
          recommendationsFavorite={recommendationsFavorite}
          emptyText={recommendationsEmptyCopy.text}
          emptyDescription={recommendationsEmptyCopy.description}
        />
      ),
      renderContent: () => (
        <HomeRecommendationsGrid
          title={vm.recommendationsTitle}
          items={vm.recommendationsItems}
          onPressItem={onPressItem}
          recommendationsFavorite={recommendationsFavorite}
        />
      ),
    }),
    reels: () => null,
    promoSlot: () => null,
  };
}
