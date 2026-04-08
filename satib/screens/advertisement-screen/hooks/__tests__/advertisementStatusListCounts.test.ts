import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';

import { countMyAdsStatusBuckets } from '../advertisementStatusListCounts';

function row(status: AdvertisementItemModel['status']): AdvertisementItemModel {
  return {
    id: `id-${status}`,
    title: '',
    priceText: '',
    locationText: '',
    status,
    statusText: '',
    counts: { views: 0, likes: 0, calls: 0, messages: 0 },
  };
}

describe('countMyAdsStatusBuckets', () => {
  it('returns zeros for empty list', () => {
    expect(countMyAdsStatusBuckets([])).toEqual({
      all: 0,
      active: 0,
      unpublished: 0,
      moderation: 0,
      archive: 0,
    });
  });

  it('counts active and advertised into active bucket', () => {
    expect(countMyAdsStatusBuckets([row('active'), row('advertised')])).toEqual({
      all: 2,
      active: 2,
      unpublished: 0,
      moderation: 0,
      archive: 0,
    });
  });

  it('maps inactive to unpublished and withdrawn to archive', () => {
    expect(countMyAdsStatusBuckets([row('inactive'), row('withdrawn')])).toEqual({
      all: 2,
      active: 0,
      unpublished: 1,
      moderation: 0,
      archive: 1,
    });
  });

  it('counts moderation separately', () => {
    expect(countMyAdsStatusBuckets([row('moderation'), row('moderation')])).toEqual({
      all: 2,
      active: 0,
      unpublished: 0,
      moderation: 2,
      archive: 0,
    });
  });

  it('increments only all for runtime-unknown status (defensive)', () => {
    const malformed = {
      id: 'x',
      title: '',
      priceText: '',
      locationText: '',
      status: 'bogus',
      statusText: '',
      counts: { views: 0, likes: 0, calls: 0, messages: 0 },
    } as unknown as AdvertisementItemModel;

    expect(countMyAdsStatusBuckets([malformed])).toEqual({
      all: 1,
      active: 0,
      unpublished: 0,
      moderation: 0,
      archive: 0,
    });
  });
});
