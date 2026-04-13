import type { AdvertisementCardCopy } from '@/components/Molecules/AdvertisementCard';

import type { AdvertisementItemModel } from './AdvertisementList.models';

export type AdvertisementListProps = {
  items: AdvertisementItemModel[];
  cardCopy: AdvertisementCardCopy;
  onPressAdvertise: (id: string) => void;
  onPressEdit: (id: string) => void;
  onPressDelete: (id: string) => void;
  onPressMore: (id: string) => void;
  onPressTitle?: (item: AdvertisementItemModel) => void;
};

