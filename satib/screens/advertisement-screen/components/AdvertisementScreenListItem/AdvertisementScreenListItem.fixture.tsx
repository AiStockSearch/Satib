import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppRestyleProvider } from '@/theme';
import { ADVERTISEMENT_CARD_SPEC_SAMPLES } from '../../advertisementCardStatusSpec';
import { ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU } from '../../advertisementScreenViewTestDefaults';

import { AdvertisementScreenListItem } from './AdvertisementScreenListItem';

const noop = () => undefined;
const noopId = (_id: string) => undefined;
const noopListingProduct = () => undefined;

function Shell({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <AppRestyleProvider forcedScheme='light'>
        <View style={{ padding: 16, maxWidth: 420 }}>{children}</View>
      </AppRestyleProvider>
    </SafeAreaProvider>
  );
}

export default {
  AllStatuses: () => (
    <Shell>
      <ScrollView>
        {ADVERTISEMENT_CARD_SPEC_SAMPLES.map((item) => (
          <AdvertisementScreenListItem
            key={item.id}
            item={item}
            listItemActionsCopy={ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU}
            onPressAdvertise={noopId}
            onPressRepublish={noopId}
            onPressEdit={noopId}
            onPressDelete={noopId}
            onPressMore={noopId}
            onPressListingProduct={noopListingProduct}
          />
        ))}
      </ScrollView>
    </Shell>
  ),
  Active: () => (
    <Shell>
      <AdvertisementScreenListItem
        item={ADVERTISEMENT_CARD_SPEC_SAMPLES[0]!}
        listItemActionsCopy={ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU}
        onPressAdvertise={noopId}
        onPressEdit={noopId}
        onPressDelete={noopId}
        onPressMore={noopId}
        onPressListingProduct={noopListingProduct}
      />
    </Shell>
  ),
  Advertised: () => (
    <Shell>
      <AdvertisementScreenListItem
        item={ADVERTISEMENT_CARD_SPEC_SAMPLES[1]!}
        listItemActionsCopy={ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU}
        onPressAdvertise={noopId}
        onPressEdit={noopId}
        onPressDelete={noopId}
        onPressMore={noopId}
        onPressListingProduct={noopListingProduct}
      />
    </Shell>
  ),
  Moderation: () => (
    <Shell>
      <AdvertisementScreenListItem
        item={ADVERTISEMENT_CARD_SPEC_SAMPLES[2]!}
        listItemActionsCopy={ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU}
        onPressAdvertise={noopId}
        onPressEdit={noopId}
        onPressDelete={noopId}
        onPressMore={noop}
        onPressListingProduct={noopListingProduct}
      />
    </Shell>
  ),
  Inactive: () => (
    <Shell>
      <AdvertisementScreenListItem
        item={ADVERTISEMENT_CARD_SPEC_SAMPLES[3]!}
        listItemActionsCopy={ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU}
        onPressAdvertise={noopId}
        onPressRepublish={noopId}
        onPressEdit={noopId}
        onPressDelete={noopId}
        onPressMore={noop}
        onPressListingProduct={noopListingProduct}
      />
    </Shell>
  ),
  Withdrawn: () => (
    <Shell>
      <AdvertisementScreenListItem
        item={ADVERTISEMENT_CARD_SPEC_SAMPLES[4]!}
        listItemActionsCopy={ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU}
        onPressAdvertise={noopId}
        onPressRepublish={noopId}
        onPressEdit={noopId}
        onPressDelete={noopId}
        onPressMore={noop}
        onPressListingProduct={noopListingProduct}
      />
    </Shell>
  ),
};
