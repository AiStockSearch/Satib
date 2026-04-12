/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';
import type { AppRestyleTheme } from '@/theme';

import { advertisementScreenStyles } from '../../Advertisement.screen.styles';
import {
  ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU,
  ADVERTISEMENT_MY_ADS_EMPTY_STATE_COPY_RU,
} from '../../advertisementScreenViewTestDefaults';
import { AdvertisementMyAdsPaginatedList } from './AdvertisementMyAdsPaginatedList';

const sampleItems: AdvertisementItemModel[] = [
  {
    id: 'ad-1',
    title: 'iPhone 15 Pro 256GB',
    priceText: '12 500 000 сум',
    locationText: 'Ташкент',
    status: 'active',
    statusText: 'Активно',
    counts: { views: 120, likes: 8, calls: 3, messages: 5 },
  },
  {
    id: 'ad-2',
    title: 'MacBook Air M2',
    priceText: '9 000 000 сум',
    locationText: 'Самарканд',
    status: 'moderation',
    statusText: 'Проверяется модератором',
    statusHint: 'Обычно это занимает до 24 часов',
    counts: { views: 0, likes: 0, calls: 0, messages: 0 },
  },
];

function ListWithItems() {
  const theme = useTheme<AppRestyleTheme>();
  return (
    <View style={{ flex: 1, minHeight: 400 }}>
      <AdvertisementMyAdsPaginatedList
        styles={advertisementScreenStyles}
        footerCaptionColor={theme.colors.foregroundOff}
        listFooterTotalPrefix='Всего объявлений:'
        listItemActionsCopy={ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU}
        myAdsEmptyStateCopy={ADVERTISEMENT_MY_ADS_EMPTY_STATE_COPY_RU}
        items={sampleItems}
        listHasMore={false}
        onPressAdvertise={() => undefined}
        onPressEdit={() => undefined}
        onPressDelete={() => undefined}
        onPressMore={() => undefined}
        onPressListingProduct={() => undefined}
      />
    </View>
  );
}

function ListEmpty() {
  const theme = useTheme<AppRestyleTheme>();
  return (
    <View style={{ flex: 1, minHeight: 320 }}>
      <AdvertisementMyAdsPaginatedList
        styles={advertisementScreenStyles}
        footerCaptionColor={theme.colors.foregroundOff}
        listFooterTotalPrefix='Всего объявлений:'
        listItemActionsCopy={ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU}
        myAdsEmptyStateCopy={ADVERTISEMENT_MY_ADS_EMPTY_STATE_COPY_RU}
        items={[]}
        isListLoading={false}
        listErrorText={null}
        onPressAdvertise={() => undefined}
        onPressEdit={() => undefined}
        onPressDelete={() => undefined}
        onPressMore={() => undefined}
        onPressListingProduct={() => undefined}
      />
    </View>
  );
}

export default {
  WithItems: () => <ListWithItems />,
  Empty: () => <ListEmpty />,
};
