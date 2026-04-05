import type { AdvertisementCountsModel } from '@/types/advertisementScreen.types';

export type AdvertisementListingCountsRowProps = {
  counts: AdvertisementCountsModel;
  /**
   * `inactive` в макете: лайк → просмотры → чат (без звонков).
   * `default`: просмотры → лайки → звонки → чат.
   */
  layout?: 'default' | 'inactiveNoCalls';
};
