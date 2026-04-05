import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';
import type { BlocksStatusMap } from '@/components/Organisms/ResilientBlockShell';
import type { HomeCategory, HomeSectionItem } from '@/screens/Home/Home.types';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';

import type { RealEstateBlockKind } from './realEstateBlocksConfig';

export type RealEstateCategoryViewModel = {
  categoryHeading: string;
  subcategories: HomeCategory[];
  accordionTitle: string;
  accordionItems: HomeSectionItem[];
  recommendationsTitle: string;
  recommendationsItems: HomeSectionItem[];
  sortLabel: string;
  filtersLabel: string;
  activeFiltersCount: number;
  sortModalTitle: string;
  closeModalLabel: string;
};

export type RealEstateCategoryViewProps = {
  vm: RealEstateCategoryViewModel;
  searchQuery: string;
  onChangeSearchQuery: (q: string) => void;
  canGoBack: boolean;
  onPressBack: () => void;
  rightActions: AppHeaderAction[];
  onPressSearchMenu: () => void;
  onPressFilters: () => void;
  onPressSubcategory: (category: HomeCategory) => void;
  onPressItem: (item: HomeSectionItem) => void;
  selectedSortId: string;
  sortDescription: string;
  sortOptions: SortSelectOption[];
  onSelectSort: (sortId: string) => void;
  status: BlocksStatusMap<RealEstateBlockKind>;
};
