export type AdvertisementStatus = 'active' | 'moderation';

export type AdvertisementCountsModel = {
  views: number;
  likes: number;
  messages: number;
  comments: number;
  saves: number;
};

export type AdvertisementItemModel = {
  id: string;
  title: string;
  priceText: string;
  locationText: string;
  activeText: string;
  counts: AdvertisementCountsModel;
  status: AdvertisementStatus;
};

