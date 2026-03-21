import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { AdvertisementItemModel, AdvertisementViewProps } from '@/types/advertisementScreen.types';

import { AdvertisementScreenView } from './Advertisement.screen';

const noop = () => undefined;
const noopId = (_id: string) => undefined;

const sampleItems: AdvertisementItemModel[] = [
  {
    id: 'ad-1',
    title: 'HP Pavilion 15, 2021 года выпуска...',
    priceText: '278 878 сум',
    locationText: 'Ташкент, Алмазарский р-н',
    status: 'active',
    statusText: 'Активно еще 13 дней',
    counts: { views: 15, likes: 15, calls: 15, messages: 15 },
  },
  {
    id: 'ad-2',
    title: 'HP Pavilion 15, 2021 года выпуска...',
    priceText: '278 878 сум',
    locationText: 'Ташкент, Алмазарский р-н',
    status: 'moderation',
    statusText: 'Проверяется модератором',
    statusHint: 'Обычно это занимает до 24 часов',
    counts: { views: 0, likes: 0, calls: 0, messages: 0 },
  },
];

function buildProps(overrides: Partial<AdvertisementViewProps> = {}): AdvertisementViewProps {
  return {
    screenBg: '#F2F3F5',
    headerTitle: 'Мои объявления',
    cartCount: 5,
    filterLabel: 'Все объявления 2',
    items: sampleItems,
    onPressBack: noop,
    onPressFilter: noop,
    onPressSearch: noop,
    onPressAdvertise: noopId,
    onPressEdit: noopId,
    onPressDelete: noopId,
    onPressMore: noopId,
    ...overrides,
  };
}

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>{children}</LinguiProvider>
    </SafeAreaProvider>
  );
}

export default {
  Default: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView {...buildProps()} />
      </View>
    </WithProviders>
  ),
  EmptyList: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView {...buildProps({ items: [], cartCount: 0 })} />
      </View>
    </WithProviders>
  ),
  SingleItem: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView {...buildProps({ items: [sampleItems[0]!] })} />
      </View>
    </WithProviders>
  ),
};
