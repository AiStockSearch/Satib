export type AdvertisementStatus = 'active' | 'moderation';

export type AdvertisementCountsModel = {
  views: number;
  likes: number;
  calls: number;
  messages: number;
};

export type AdvertisementItemModel = {
  id: string;
  title: string;
  priceText: string;
  locationText: string;
  status: AdvertisementStatus;
  statusText: string;
  statusHint?: string;
  counts: AdvertisementCountsModel;
};

export type AdvertisementViewProps = {
  screenBg: string;
  headerTitle: string;
  cartCount: number;
  filterLabel: string;
  items: AdvertisementItemModel[];

  onPressBack: () => void;
  onPressFilter: () => void;
  onPressSearch: () => void;
  onPressAdvertise: (id: string) => void;
  onPressEdit: (id: string) => void;
  onPressDelete: (id: string) => void;
  onPressMore: (id: string) => void;
};
