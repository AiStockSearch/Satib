import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard';
import { HOME_OFFER_CARD_FEATURED_DESIGN_H } from '@/components/Molecules/HomeOfferCard/HomeOfferCardFeatured.styles';
import { ListingActionToolbar } from '@/components/Molecules/ListingActionToolbar';
import type { BlocksSectionListRenderers } from '@/components/Organisms/BlocksSectionList';
import { HomeAccordionBlock } from '@/components/Organisms/HomeAccordionBlock';
import { HOME_ACCORDION_PARALLAX_CAROUSEL_MIN_HEIGHT } from '@/components/Organisms/HomeAccordionParallaxCarousel/HomeAccordionParallaxCarousel';
import { HomeFeaturedHorizontal } from '@/components/Organisms/HomeFeaturedHorizontal';
import { HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT } from '@/components/Organisms/HomeRecommendationsGrid/homeRecommendationsGrid.constants';
import { HOME_HEADER_CHROME_FG } from '@/constants/homeHeaderChrome';
import { createResilientShellRenderer } from '@/screens/_shared/createResilientShellRenderer';
import { vs } from '@/utils/scale';
import { t } from '@lingui/macro';
import { View } from 'react-native';
import { HomeSectionHeader } from '@/components/Molecules/HomeSectionHeader';
import { homeSectionRowKey } from '../../HomeSubcategories.types';
import { HOME_BLOCK_IDS, type HomeBlockKind } from '../../homeBlocksConfig';
import { homeBlocksRenderersStyles } from './HomeBlocksRenderers.styles';
import type { CreateHomeBlocksRenderersParams } from './HomeBlocksRenderers.types';
import { SubcategoriesBlockWrapper } from './SubcategoriesBlockWrapper';
import { RecommendationsBlockWrapper } from './RecommendationsBlockWrapper';

export function createHomeBlocksRenderers({
  vm,
  status,
  subcategoriesSectionTitle,
  subcategoriesToolbarCopy,
  recommendationsEmptyCopy,
  onPressCategory,
  onPressItem,
  showOnMap = true,
  onPressShowOnMap,
  onPressSortToolbar,
  onPressFiltersToolbar,
  sortToolbarActive,
  filtersBadgeVisible,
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
            <View style={homeBlocksRenderersStyles.featuredToolbarWrap}>
              <ListingActionToolbar
                sortLabel={subcategoriesToolbarCopy.sort}
                filtersLabel={subcategoriesToolbarCopy.filters}
                onPressSort={onPressSortToolbar}
                onPressFilters={onPressFiltersToolbar}
                sortActive={sortToolbarActive}
                filtersBadgeVisible={filtersBadgeVisible}
                showOnMapLabel={showOnMap ? t`Показать на карте` : undefined}
                onPressShowOnMap={showOnMap ? onPressShowOnMap : undefined}
                testIDs={{
                  sortButton: 'home-subcategories-sort-button',
                  filtersButton: 'home-subcategories-filters-button',
                  sortActiveIndicator: 'home-subcategories-sort-active-indicator',
                  filtersBadge: 'home-subcategories-filters-badge',
                  showOnMapButton: 'home-subcategories-show-on-map-button',
                }}
              />
            </View>
          </View>
        );
      }
      return (
        <>
          <View style={{ paddingTop: 20 }}>
            <HomeSectionHeader title={subcategoriesSectionTitle} />
            <SubcategoriesBlockWrapper
              categories={vm.categories}
              status={status.subcategories}
              onPressCategory={onPressCategory}
              loaderColor={HOME_HEADER_CHROME_FG}
            />
          </View>
          <View style={homeBlocksRenderersStyles.featuredToolbarWrap}>
            <ListingActionToolbar
              sortLabel={subcategoriesToolbarCopy.sort}
              filtersLabel={subcategoriesToolbarCopy.filters}
              onPressSort={onPressSortToolbar}
              onPressFilters={onPressFiltersToolbar}
              sortActive={sortToolbarActive}
              filtersBadgeVisible={filtersBadgeVisible}
              showOnMapLabel={showOnMap ? t`Показать на карте` : undefined}
              onPressShowOnMap={showOnMap ? onPressShowOnMap : undefined}
              testIDs={{
                sortButton: 'home-subcategories-sort-button',
                filtersButton: 'home-subcategories-filters-button',
                sortActiveIndicator: 'home-subcategories-sort-active-indicator',
                filtersBadge: 'home-subcategories-filters-badge',
                showOnMapButton: 'home-subcategories-show-on-map-button',
              }}
            />
          </View>
        </>
      );
    },
    accordion: accordionRenderer,
    featured: createResilientShellRenderer({
      blockId: HOME_BLOCK_IDS.featured,
      loaderColor: HOME_HEADER_CHROME_FG,
      loadingMinHeight: vs(HOME_OFFER_CARD_FEATURED_DESIGN_H),
      status: status.featured,
      renderContent: () => <HomeFeaturedHorizontal items={vm.featuredItems} onPressItem={onPressItem} />,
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
      renderContent: () => (
        <RecommendationsBlockWrapper
          title={vm.recommendationsTitle}
          items={vm.recommendationsItems}
          onPressItem={onPressItem}
          recommendationsFavorite={recommendationsFavorite}
          emptyText={recommendationsEmptyCopy.text}
          emptyDescription={recommendationsEmptyCopy.description}
          status={{
            isLoading: status.recommendations.isLoading,
            isError: status.recommendations.isError,
            isEmpty: status.recommendations.isEmpty,
          }}
        />
      ),
    }),
    reels: () => null,
    promoSlot: () => null,
  };
}
