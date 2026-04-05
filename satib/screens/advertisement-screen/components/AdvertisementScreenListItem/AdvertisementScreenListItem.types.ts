import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';

export type AdvertisementScreenListItemProps = {
  item: AdvertisementItemModel;
  onPressAdvertise: (id: string) => void;
  onPressRepublish?: (id: string) => void;
  onPressEdit: (id: string) => void;
  onPressDelete: (id: string) => void;
  onPressMore: (id: string) => void;
};
