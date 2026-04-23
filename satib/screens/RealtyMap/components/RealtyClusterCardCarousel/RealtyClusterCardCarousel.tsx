import React, { memo, useCallback, useEffect, useMemo, useRef } from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { Dimensions, FlatList, Pressable, StyleSheet, View } from 'react-native';

import type { MapMarker } from '@/api/ads/ads.types';
import { Typography } from '@/components/Typography';

type Props = {
  visible: boolean;
  items: MapMarker[];
  activeIndex: number;
  onIndexChange: (nextIndex: number) => void;
};

type ClusterCardItem = Pick<MapMarker, 'listingId' | 'title' | 'priceLabel'>;

export const RealtyClusterCardCarousel = memo(function RealtyClusterCardCarousel({
  visible,
  items,
  activeIndex,
  onIndexChange,
}: Props) {
  const { i18n } = useLingui();
  const listRef = useRef<FlatList<ClusterCardItem> | null>(null);
  const cardWidth = useMemo(() => Math.max(Dimensions.get('window').width - 32, 240), []);
  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: {
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 18,
        },
        listWrap: {
          paddingHorizontal: 16,
        },
        card: {
          width: cardWidth,
          minHeight: 92,
          borderRadius: 14,
          padding: 12,
          marginRight: 10,
          backgroundColor: '#FFFFFF',
          justifyContent: 'center',
          borderWidth: 1,
          borderColor: '#E6E8ED',
        },
        title: {
          marginBottom: 4,
        },
      }),
    [cardWidth],
  );

  const onMomentumScrollEnd = useCallback(
    (event: { nativeEvent: { contentOffset: { x: number } } }) => {
      const rawIndex = Math.round(event.nativeEvent.contentOffset.x / cardWidth);
      const nextIndex = Math.max(0, Math.min(items.length - 1, rawIndex));
      if (nextIndex !== activeIndex) {
        onIndexChange(nextIndex);
      }
    },
    [activeIndex, cardWidth, items.length, onIndexChange],
  );

  useEffect(() => {
    if (!visible || items.length === 0) {
      return;
    }

    const nextIndex = Math.max(0, Math.min(items.length - 1, activeIndex));
    listRef.current?.scrollToIndex({ index: nextIndex, animated: true });
  }, [activeIndex, cardWidth, items.length, visible]);

  const renderItem = useCallback(
    ({ item }: { item: ClusterCardItem }) => (
      <View style={styles.card}>
        <Typography weight='semiBold' numberOfLines={1} style={styles.title}>
          {item.title?.trim() || i18n._(t`Объявление`)}
        </Typography>
        <Typography numberOfLines={1}>{item.priceLabel?.trim() || i18n._(t`Цена по запросу`)}</Typography>
      </View>
    ),
    [i18n, styles.card, styles.title],
  );

  if (!visible || items.length === 0) {
    return null;
  }

  return (
    <View testID='realty-cluster-carousel' style={styles.root}>
      <Pressable
        testID='realty-cluster-carousel-focus-active'
        onPress={() => {
          if (items.length > 0) {
            onIndexChange(Math.max(0, Math.min(items.length - 1, activeIndex)));
          }
        }}
      >
        <Typography>{i18n._(t`Объектов в кластере: ${items.length}`)}</Typography>
      </Pressable>
      <FlatList
        ref={listRef}
        testID='realty-cluster-carousel-list'
        data={items}
        keyExtractor={(item) => item.listingId}
        horizontal
        pagingEnabled
        onMomentumScrollEnd={onMomentumScrollEnd}
        initialScrollIndex={Math.max(0, Math.min(items.length - 1, activeIndex))}
        getItemLayout={(_data, index) => ({ length: cardWidth, offset: cardWidth * index, index })}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listWrap}
      />
    </View>
  );
});
