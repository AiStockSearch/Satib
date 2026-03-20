import type { AdvertisementItemModel } from '@/components/Organisms/AdvertisementList';

export type AdvertisementCardProps = {
  item: AdvertisementItemModel;
  onPressAdvertise: (id: string) => void;
  onPressEdit: (id: string) => void;
  onPressDelete: (id: string) => void;
  onPressMore: (id: string) => void;
};

