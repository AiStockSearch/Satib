/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { AdvertisementMyAdsListEmptyState } from './AdvertisementMyAdsListEmptyState';

export default {
  Empty: () => (
    <AdvertisementMyAdsListEmptyState isLoading={false} errorText={null} onRetry={() => undefined} />
  ),
  Loading: () => (
    <AdvertisementMyAdsListEmptyState isLoading errorText={null} onRetry={() => undefined} />
  ),
  Error: () => (
    <AdvertisementMyAdsListEmptyState
      isLoading={false}
      errorText='Таймаут'
      onRetry={() => undefined}
    />
  ),
};
