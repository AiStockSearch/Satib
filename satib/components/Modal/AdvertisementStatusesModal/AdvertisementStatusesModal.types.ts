export type AdvertisementStatusStatItem = {
  id: string;
  label: string;
  count: number;
};

export type AdvertisementStatusesModalScreenProps = {
  visible: boolean;
  onClose: () => void;
  items: AdvertisementStatusStatItem[];
  onSelect: (id: string) => void;
};

export type AdvertisementStatusesModalProps = {
  visible: boolean;
  onClose: () => void;
  items: AdvertisementStatusStatItem[];
  onSelect: (id: string) => void;
};
