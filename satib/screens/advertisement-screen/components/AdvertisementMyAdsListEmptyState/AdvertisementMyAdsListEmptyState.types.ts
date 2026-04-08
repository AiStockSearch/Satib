import type { AdvertisementMyAdsEmptyStateCopy } from '@/types/advertisementScreen.types';

export type AdvertisementMyAdsListEmptyStateProps = {
  copy: AdvertisementMyAdsEmptyStateCopy;
  isLoading: boolean;
  errorText: string | null;
  onRetry: () => void;
};

