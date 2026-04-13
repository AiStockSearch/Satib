import React, { memo, useCallback } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import type { ListRenderItemInfo } from 'react-native';
import { useLingui } from '@lingui/react';

import { vs } from '@/utils/scale';
import { AdvertisementCard } from '@/components/Molecules/AdvertisementCard';

import type { AdvertisementItemModel } from './AdvertisementList.models';
import type { AdvertisementListProps } from './AdvertisementList.types';

const SEPARATOR_HEIGHT = vs(12);
const LIST_PADDING_BOTTOM = 60;

export const AdvertisementList = memo(function AdvertisementList({
  items,
  cardCopy,
  onPressAdvertise,
  onPressEdit,
  onPressDelete,
  onPressMore,
  onPressTitle,
}: AdvertisementListProps) {
  const { i18n } = useLingui();

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<AdvertisementItemModel>) => (
      <AdvertisementCard
        copy={cardCopy}
        item={item}
        onPressAdvertise={onPressAdvertise}
        onPressEdit={onPressEdit}
        onPressDelete={onPressDelete}
        onPressMore={onPressMore}
        onPressTitle={onPressTitle}
      />
    ),
    [cardCopy, onPressAdvertise, onPressDelete, onPressEdit, onPressMore, onPressTitle]
  );

  return (
    <FlatList
      testID='advertisement-list'
      data={items}
      extraData={i18n.locale}
      keyExtractor={(x) => x.id}
      renderItem={renderItem}
      contentContainerStyle={styles.listContent}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
  );
});

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: LIST_PADDING_BOTTOM,
  },
  separator: {
    height: SEPARATOR_HEIGHT,
  },
});

