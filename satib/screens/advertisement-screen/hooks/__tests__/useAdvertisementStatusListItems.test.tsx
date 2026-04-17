/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { renderHook } from '@testing-library/react-native';
import { useLingui } from '@lingui/react';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';

import { MY_ADS_STATUS_MODAL_RESET_FILTERS_ID } from '../myAds/advertisementMyAdsMapping';
import { useAdvertisementStatusListItems } from '../useAdvertisementStatusListItems';

function wrapper({ children }: { children: React.ReactNode }) {
  return <LinguiProvider>{children}</LinguiProvider>;
}

function row(
  status: AdvertisementItemModel['status'],
  backendStatus: NonNullable<AdvertisementItemModel['backendStatus']>,
): AdvertisementItemModel {
  return {
    id: `id-${status}`,
    title: '',
    priceText: '',
    locationText: '',
    status,
    backendStatus,
    statusText: '',
    counts: { views: 0, likes: 0, calls: 0, messages: 0 },
  };
}

function useStatusListProbe(loaded: AdvertisementItemModel[]) {
  const { i18n } = useLingui();
  return useAdvertisementStatusListItems(i18n, loaded);
}

describe('useAdvertisementStatusListItems', () => {
  it('appends reset row when loaded list is empty (all counts zero)', () => {
    const { result } = renderHook(() => useStatusListProbe([]), { wrapper });
    expect(result.current).toHaveLength(8);
    expect(result.current[7]).toMatchObject({
      id: MY_ADS_STATUS_MODAL_RESET_FILTERS_ID,
      showCount: false,
    });
    expect(result.current.slice(0, 7).every((item) => item.showCount === false)).toBe(true);
    expect(result.current[0].count).toBe(0);
  });

  it('does not append reset row when there is at least one item', () => {
    const { result } = renderHook(() => useStatusListProbe([row('active', 'ACTIVE')]), { wrapper });
    expect(result.current).toHaveLength(7);
    expect(result.current.map((r) => r.id)).not.toContain(MY_ADS_STATUS_MODAL_RESET_FILTERS_ID);
    expect(result.current[0].count).toBe(1);
  });
});
