import React from 'react';

import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';
import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard';
import { HomeAccordionBlock } from '@/components/Organisms/HomeAccordionBlock';
import { HomeRecommendationsGrid } from '@/components/Organisms/HomeRecommendationsGrid';
import { HomeSubcategoriesHorizontalGridCarousel } from '@/components/Organisms/HomeSubcategoriesHorizontalGridCarousel';
import type { HomeCategory, HomeSectionItem } from '@/screens/Home/Home.types';
import type { BlocksSectionListRenderers } from '@/components/Organisms/BlocksSectionList';
import { HOME_HEADER_CHROME_FG } from '@/screens/Home/constants/homeChrome';
import { HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT } from '@/components/Organisms/HomeRecommendationsGrid/HomeRecommendationsGrid';
import { createResilientShellRenderer } from '@/screens/_shared/createResilientShellRenderer';
import type { RealEstateCategoryViewModel } from '../../RealEstateCategory.types';
import type { RealEstateCategoryViewProps } from '../../RealEstateCategory.screen';
import { HOME_ACCORDION_PARALLAX_CAROUSEL_MIN_HEIGHT } from '@/components/Organisms/HomeAccordionParallaxCarousel/HomeAccordionParallaxCarousel';

import type { RealEstateBlockKind } from '@/screens/RealEstateCategory/realEstateBlocksConfig';

type ToolbarParams = Pick<
  RealEstateCategoryViewProps,
  | 'sortDescription'
  | 'sortOptions'
  | 'selectedSortId'
  | 'onSelectSort'
  | 'onPressFilters'
>;

export type CreateRealEstateBlocksRenderersParams = {
  vm: RealEstateCategoryViewModel;
  sort: ToolbarParams;
  status: RealEstateCategoryViewProps['status'];
  onPressSubcategory: (category: HomeCategory) => void;
  onPressItem: (item: HomeSectionItem) => void;
  RealEstateSortFilterToolbar: React.ComponentType<{
    sortLabel: string;
    sortDescription: string;
    sortOptions: SortSelectOption[];
    selectedSortId: string;
    filtersLabel: string;
    activeFiltersCount: number;
    onSelectSort: (sortId: string) => void;
    onPressFilters: () => void;
  }>;
};

export function createRealEstateBlocksRenderers({
  vm,
  sort,
  onPressSubcategory,
  onPressItem,
  RealEstateSortFilterToolbar,
  status,
}: CreateRealEstateBlocksRenderersParams): BlocksSectionListRenderers<RealEstateBlockKind> {
  return {
    subcategories: () => (
      <HomeSubcategoriesHorizontalGridCarousel categories={vm.subcategories} onPressCategory={onPressSubcategory} />
    ),
    sortFilter: () => (
      <RealEstateSortFilterToolbar
        sortLabel={vm.sortLabel}
        sortDescription={sort.sortDescription}
        sortOptions={sort.sortOptions}
        selectedSortId={sort.selectedSortId}
        filtersLabel={vm.filtersLabel}
        activeFiltersCount={vm.activeFiltersCount}
        onSelectSort={sort.onSelectSort}
        onPressFilters={sort.onPressFilters}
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
            items={vm.accordionItems.map((item) => ({
              ...item,
              image: Array.isArray(item.image) ? item.image[0] : item.image,
            }))}
            onPressItem={(card: HomeAccordionCardItem) => onPressItem({ ...card, priceText: '' })}
          />
        ),
    }),
    recommendations: createResilientShellRenderer({
      blockId: 'home-block-recommendations',
      loaderColor: HOME_HEADER_CHROME_FG,
      loadingMinHeight: HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT,
      status: {
        isLoading: status.recommendations.isLoading && vm.recommendationsItems.length === 0,
        isError: status.recommendations.isError,
        isEmpty: status.recommendations.isEmpty || vm.recommendationsItems.length === 0,
      },
      renderContent: () => (
          <HomeRecommendationsGrid title={vm.recommendationsTitle} items={vm.recommendationsItems} onPressItem={onPressItem} />
        ),
    }),
  };
}

