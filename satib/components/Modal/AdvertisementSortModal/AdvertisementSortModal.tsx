import type { AdvertisementSortModalProps } from './AdvertisementSortModal.types';
import { AdvertisementSortModalConnected } from './AdvertisementSortModal.connected';

export function AdvertisementSortModal(props: AdvertisementSortModalProps) {
  return <AdvertisementSortModalConnected {...props} />;
}

