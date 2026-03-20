import type { AdvertisementItemModel } from './AdvertisementList.models';

export type AdvertisementListProps = {
  items: AdvertisementItemModel[];
  onPressAdvertise: (id: string) => void;
  onPressEdit: (id: string) => void;
  onPressDelete: (id: string) => void;
  onPressMore: (id: string) => void;
};

