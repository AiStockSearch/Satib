import type { RefObject } from 'react';

import type {
  AdvertisementItemModel,
  AdvertisementListItemActionsCopy,
  AdvertisementMyAdsEmptyStateCopy,
} from '@/types/advertisementScreen.types';
import type { ScrollPaginatedFlatListHandle } from '@/wrapper/ScrollPaginatedFlatList';

import type { AdvertisementScreenLayoutStyles } from '../../Advertisement.screen.styles';

export type AdvertisementMyAdsPaginatedListProps = {
  styles: AdvertisementScreenLayoutStyles;
  footerCaptionColor: string;
  /** Локализованный префикс «Всего объявлений:» из VM. */
  listFooterTotalPrefix: string;
  listItemActionsCopy: AdvertisementListItemActionsCopy;
  myAdsEmptyStateCopy: AdvertisementMyAdsEmptyStateCopy;
  listRef?: RefObject<ScrollPaginatedFlatListHandle<AdvertisementItemModel> | null>;
  items: AdvertisementItemModel[];
  listHasMore?: boolean;
  onListLoadMore?: () => void;
  isListLoading?: boolean;
  listErrorText?: string | null;
  onRetryList?: () => void;
  onPressAdvertise: (id: string) => void;
  onPressRepublish?: (id: string) => void;
  onPressEdit: (id: string) => void;
  onPressDelete: (id: string) => void;
  onPressMore: (id: string) => void;
  onPressListingProduct: (item: AdvertisementItemModel) => void;
};
