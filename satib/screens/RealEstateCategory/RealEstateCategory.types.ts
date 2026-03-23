import type { HomeCategory, HomeSectionItem } from '@/screens/Home/Home.types';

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
  filterModalTitle: string;
  closeModalLabel: string;
};
