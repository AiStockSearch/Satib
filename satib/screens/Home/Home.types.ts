import type { ImageSourcePropType } from 'react-native';

export type HomeSectionItem = {
  id: string;
  title: string;
  priceText: string;
  currencyCode?: string;
  subtitle: string;
  badge?: string;
  image?: ImageSourcePropType | ImageSourcePropType[];
};

export type HomeCategory = {
  id: string;
  label: string;
  image?: ImageSourcePropType;
  /** Фон плитки категории (макет Figma); иначе хэш по `id`. */
  tileBackgroundColor?: string;
  offer: HomeSectionItem;
};



export type HomeViewModel = {
  title: string;
  subtitle: string;
  categories: HomeCategory[];
  accordionTitle: string;
  accordionItems: HomeSectionItem[];
  featuredTitle: string;
  featuredItems: HomeSectionItem[];
  recommendationsTitle: string;
  recommendationsItems: HomeSectionItem[];
};
