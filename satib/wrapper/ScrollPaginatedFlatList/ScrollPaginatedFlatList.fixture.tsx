import React, { useMemo, useRef, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

import { ScrollPaginatedFlatList } from './ScrollPaginatedFlatList';
import type { ScrollPaginatedFlatListHandle } from './ScrollPaginatedFlatList.types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Row = { id: string; label: string };

const many = (n: number, prefix = 'id'): Row[] =>
  Array.from({ length: n }, (_, i) => ({ id: `${prefix}-${i}`, label: `Элемент ${i + 1}` }));

/** Cosmos WithLoadMoreDemo: начальный размер, порция догрузки и лимит догруженных строк. */
const INITIAL_PAGING_DEMO_COUNT = 12;
const PAGING_BATCH_SIZE = 5;
const MAX_APPENDED_ROWS = 100;

export default {
  Default: () => (
    <View style={styles.shell}>
      <ScrollPaginatedFlatList<Row>
        testID='cosmos-scroll-paginated-default'
        data={many(18)}
        keyExtractor={(x) => x.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text>{item.label}</Text>
          </View>
        )}
        renderListFooter={({ itemCount }) => (
          <Text style={styles.footerHint}>В списке: {itemCount}</Text>
        )}
      />
    </View>
  ),

  WithLoadMoreDemo: () => {
    const listRef = useRef<ScrollPaginatedFlatListHandle<Row>>(null);
    const [hasMore, setHasMore] = useState(true);
    const nextKey = useRef(0);
    const initial = useMemo(() => many(INITIAL_PAGING_DEMO_COUNT, 'p0'), []);

    return (
      <View style={styles.shell}>
        <Text style={styles.banner}>
          Скролл к низу (≈200 px) → лоудер → appendItems по {PAGING_BATCH_SIZE} строк (до{' '}
          {MAX_APPENDED_ROWS} догруженных, итого до {INITIAL_PAGING_DEMO_COUNT + MAX_APPENDED_ROWS} в списке)
        </Text>
        <ScrollPaginatedFlatList<Row>
          ref={listRef}
          testID='cosmos-scroll-paginated-paging'
          data={initial}
          keyExtractor={(x) => x.id}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Text>{item.label}</Text>
            </View>
          )}
          hasMore={hasMore}
          onLoadMore={() => {
            setTimeout(() => {
              const batch = Array.from({ length: PAGING_BATCH_SIZE }, () => {
                const k = nextKey.current++;
                return { id: `more-${k}`, label: `Догрузка ${k + 1}` };
              });
              listRef.current?.appendItems(batch);
              if (nextKey.current >= MAX_APPENDED_ROWS) {
                setHasMore(false);
              }
            }, 600);
          }}
          renderListFooter={({ itemCount }) => (
            <Text style={styles.footerHint}>В списке: {itemCount}</Text>
          )}
        />
      </View>
    );
  },

  /** Pull-to-refresh: новая ссылка `data` сбрасывает догруженные через `appendItems` строки. */
  WithPullToRefresh: () => {
    const listRef = useRef<ScrollPaginatedFlatListHandle<Row>>(null);
    const [refreshing, setRefreshing] = useState(false);
    const [seed, setSeed] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const nextKey = useRef(0);
    const initial = useMemo(() => many(INITIAL_PAGING_DEMO_COUNT, `r${seed}`), [seed]);

    return (
      <View style={styles.shell}>
        <Text style={styles.banner}>
          Потяните список вниз сверху — обновление; после refresh префикс id меняется, догрузка сбрасывается. Скролл к низу
          — как в WithLoadMoreDemo.
        </Text>
        <ScrollPaginatedFlatList<Row>
          ref={listRef}
          testID='cosmos-scroll-paginated-refresh'
          data={initial}
          keyExtractor={(x) => x.id}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Text>{item.label}</Text>
            </View>
          )}
          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true);
            setTimeout(() => {
              nextKey.current = 0;
              setHasMore(true);
              setSeed((s) => s + 1);
              setRefreshing(false);
            }, 900);
          }}
          hasMore={hasMore}
          onLoadMore={() => {
            setTimeout(() => {
              const batch = Array.from({ length: PAGING_BATCH_SIZE }, () => {
                const k = nextKey.current++;
                return { id: `more-${k}`, label: `Догрузка ${k + 1}` };
              });
              listRef.current?.appendItems(batch);
              if (nextKey.current >= MAX_APPENDED_ROWS) {
                setHasMore(false);
              }
            }, 600);
          }}
          renderListFooter={({ itemCount }) => (
            <Text style={styles.footerHint}>В списке: {itemCount}</Text>
          )}
        />
      </View>
    );
  },

  AppendViaRef: () => {
    const insets = useSafeAreaInsets();
    const ref = useRef<ScrollPaginatedFlatListHandle<Row>>(null);
    return (
      <View style={[styles.shell, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
        <Button
          title='appendItems([новая строка])'
          onPress={() => ref.current?.appendItems([{ id: `new-${Date.now()}`, label: 'Строка с ref' }])}
        />
        <ScrollPaginatedFlatList<Row>
          ref={ref}
          testID='cosmos-scroll-paginated-ref'
          data={many(6)}
          keyExtractor={(x) => x.id}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Text>{item.label}</Text>
            </View>
          )}
          renderListFooter={({ itemCount }) => (
            <Text style={styles.footerHint}>Всего: {itemCount}</Text>
          )}
        />
      </View>
    );
  },
};

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    minHeight: 520,
    paddingHorizontal: 12,
  },
  banner: {
    marginBottom: 8,
    fontSize: 12,
    color: 'hsla(0, 0%, 0%, 0.55)',
  },
  row: {
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'hsla(0, 0%, 0%, 0.08)',
  },
  footerHint: {
    marginTop: 12,
    fontSize: 12,
    color: 'hsla(0, 0%, 0%, 0.45)',
  },
});
