import type { AdvertisementItemModel, AdvertisementListItemActionsCopy } from '@/types/advertisementScreen.types';

export type AdvertisementScreenListItemProps = {
  item: AdvertisementItemModel;
  listItemActionsCopy: AdvertisementListItemActionsCopy;
  onPressAdvertise: (id: string) => void;
  onPressRepublish?: (id: string) => void;
  onPressEdit: (id: string) => void;
  onPressDelete: (id: string) => void;
  onPressMore: (id: string) => void;
  onPressListingProduct: (item: AdvertisementItemModel) => void;
};
