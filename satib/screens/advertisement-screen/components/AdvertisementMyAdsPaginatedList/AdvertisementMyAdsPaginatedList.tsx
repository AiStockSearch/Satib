import React, { memo, useCallback, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ScrollPaginatedFlatList } from '@/wrapper/ScrollPaginatedFlatList';

import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';

import { AdvertisementScreenListItem } from '../AdvertisementScreenListItem';
import { AdvertisementScreenListSeparator } from '../AdvertisementScreenListSeparator';
import { AdvertisementMyAdsListEmptyState } from '../AdvertisementMyAdsListEmptyState';
import type { AdvertisementMyAdsPaginatedListProps } from './AdvertisementMyAdsPaginatedList.types';
const noop = () => undefined;

export const AdvertisementMyAdsPaginatedList = memo(function AdvertisementMyAdsPaginatedList({
  styles,
  footerCaptionColor,
  listFooterTotalPrefix,
  listItemActionsCopy,
  myAdsEmptyStateCopy,
  listRef,
  items,
  listHasMore,
  onListLoadMore,
  isListLoading,
  listErrorText,
  onRetryList,
  onPressAdvertise,
  onPressRepublish,
  onPressEdit,
  onPressDelete,
  onPressMore,
  onPressListingProduct,
}: AdvertisementMyAdsPaginatedListProps) {
  const footerThemed = useMemo(
    () => StyleSheet.create({ text: { color: footerCaptionColor } }),
    [footerCaptionColor]
  );

  const renderItem = useCallback(
    ({ item }: { item: AdvertisementItemModel }) => (
      <AdvertisementScreenListItem
        item={item}
        listItemActionsCopy={listItemActionsCopy}
        onPressAdvertise={onPressAdvertise}
        onPressRepublish={onPressRepublish}
        onPressEdit={onPressEdit}
        onPressDelete={onPressDelete}
        onPressMore={onPressMore}
        onPressListingProduct={onPressListingProduct}
      />
    ),
    [
      listItemActionsCopy,
      onPressAdvertise,
      onPressRepublish,
      onPressDelete,
      onPressEdit,
      onPressMore,
      onPressListingProduct,
    ]
  );

  return (
    <ScrollPaginatedFlatList<AdvertisementItemModel>
      ref={listRef}
      data={items}
      bounces={false}
      keyExtractor={(x) => x.id}
      renderItem={renderItem}
      contentContainerStyle={styles.listContent}
      ItemSeparatorComponent={AdvertisementScreenListSeparator}
      ListEmptyComponent={
        <AdvertisementMyAdsListEmptyState
          copy={myAdsEmptyStateCopy}
          isLoading={isListLoading ?? false}
          errorText={listErrorText ?? null}
          onRetry={onRetryList ?? noop}
        />
      }
      onLoadMore={onListLoadMore}
      hasMore={listHasMore}
      keyboardDismissMode='on-drag'
      keyboardShouldPersistTaps='handled'
      loadMoreDistanceFromBottomPx={200}
      renderListFooter={({ itemCount }) => (
        <View style={styles.listFooterWrap}>
          <Typography variant='caption' weight='regular' style={[styles.footerText, footerThemed.text]}>
            {listFooterTotalPrefix} {itemCount}
          </Typography>
        </View>
      )}
    />
  );
});
