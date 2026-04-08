/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ADVERTISEMENT_MY_ADS_EMPTY_STATE_COPY_RU } from '../../advertisementScreenViewTestDefaults';

import { AdvertisementMyAdsListEmptyState } from './AdvertisementMyAdsListEmptyState';

const copy = ADVERTISEMENT_MY_ADS_EMPTY_STATE_COPY_RU;

export default {
  Empty: () => (
    <AdvertisementMyAdsListEmptyState copy={copy} isLoading={false} errorText={null} onRetry={() => undefined} />
  ),
  Loading: () => (
    <AdvertisementMyAdsListEmptyState copy={copy} isLoading errorText={null} onRetry={() => undefined} />
  ),
  Error: () => (
    <AdvertisementMyAdsListEmptyState
      copy={copy}
      isLoading={false}
      errorText='Таймаут'
      onRetry={() => undefined}
    />
  ),
};
