import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Platform,
  StyleSheet,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { useLingui } from '@lingui/react';

import { vs } from '@/utils/scale';

import type {
  ScrollPaginatedFlatListHandle,
  ScrollPaginatedFlatListProps,
} from './ScrollPaginatedFlatList.types';

const DEFAULT_PERF = {
  initialNumToRender: 10,
  maxToRenderPerBatch: 8,
  windowSize: 10,
  removeClippedSubviews: Platform.OS === 'android',
} as const;

function renderOptionalListFooter(F: ScrollPaginatedFlatListProps<unknown>['ListFooterComponent']): React.ReactNode {
  if (F == null) {
    return null;
  }
  if (React.isValidElement(F)) {
    return F;
  }
  const Comp = F as React.ComponentType<object>;
  return <Comp />;
}

function distanceFromEndPx(e: NativeScrollEvent): number {
  const { contentSize, layoutMeasurement, contentOffset } = e;
  return contentSize.height - layoutMeasurement.height - contentOffset.y;
}

const ScrollPaginatedFlatListInner = forwardRef(function ScrollPaginatedFlatListInner(
  {
    onLoadMore,
    hasMore,
    loadMoreDistanceFromBottomPx = 200,
    loadMoreExitDistancePx = 280,
    performanceOverrides,
    ListFooterComponent,
    renderListFooter,
    onScroll: userOnScroll,
    data,
    onEndReached: _omitOnEndReached,
    onEndReachedThreshold: _omitOnEndThreshold,
    extraData,
    ...flatListProps
  }: ScrollPaginatedFlatListProps<unknown>,
  ref: React.ForwardedRef<ScrollPaginatedFlatListHandle<unknown>>,
) {
  const { i18n } = useLingui();
  const listExtraData = useMemo(() => [extraData, i18n.locale] as const, [extraData, i18n.locale]);

  const flatListRef = useRef<FlatList<unknown>>(null);
  const [appended, setAppended] = useState<unknown[]>([]);
  const [loadingMore, setLoadingMore] = useState(false);

  const dataSnapshotRef = useRef(data);
  useEffect(() => {
    if (dataSnapshotRef.current !== data) {
      dataSnapshotRef.current = data;
      setAppended([]);
    }
  }, [data]);

  const hasMoreRef = useRef(hasMore);
  useEffect(() => {
    hasMoreRef.current = hasMore;
  }, [hasMore]);

  const canTriggerNextRef = useRef(true);
  const pendingLoadRef = useRef(false);

  const displayData = useMemo(
    () => [...Array.from(data ?? []), ...appended],
    [data, appended],
  );
  const itemCount = displayData.length;

  const appendItems = useCallback((items: unknown[]) => {
    if (items.length > 0) {
      setAppended((prev) => [...prev, ...items]);
    }
    setLoadingMore(false);
    pendingLoadRef.current = false;
    requestAnimationFrame(() => {
      if (hasMoreRef.current !== false) {
        canTriggerNextRef.current = true;
      }
    });
  }, []);

  const cancelLoadMore = useCallback(() => {
    setLoadingMore(false);
    pendingLoadRef.current = false;
    requestAnimationFrame(() => {
      canTriggerNextRef.current = true;
    });
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      appendItems,
      cancelLoadMore,
      getFlatList: () => flatListRef.current as FlatList<unknown> | null,
    }),
    [appendItems, cancelLoadMore],
  );

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      userOnScroll?.(event);

      if (!onLoadMore || hasMoreRef.current === false) {
        return;
      }

      const d = distanceFromEndPx(event.nativeEvent);

      if (d > loadMoreExitDistancePx) {
        canTriggerNextRef.current = true;
      }

      if (d <= loadMoreDistanceFromBottomPx && canTriggerNextRef.current && !pendingLoadRef.current) {
        canTriggerNextRef.current = false;
        pendingLoadRef.current = true;
        setLoadingMore(true);
        onLoadMore();
      }
    },
    [loadMoreDistanceFromBottomPx, loadMoreExitDistancePx, onLoadMore, userOnScroll],
  );

  const ListFooter = useMemo(() => {
    const userFooterNode = renderListFooter?.({ itemCount });
    const legacyFooter = renderOptionalListFooter(ListFooterComponent);
    if (!loadingMore && !userFooterNode && !legacyFooter) {
      return undefined;
    }
    function CompositeFooter() {
      return (
        <>
          {loadingMore ? (
            <View style={styles.footerLoading} accessibilityLabel='list-loading-more'>
              <ActivityIndicator />
            </View>
          ) : null}
          {userFooterNode}
          {legacyFooter}
        </>
      );
    }
    return CompositeFooter;
  }, [ListFooterComponent, itemCount, loadingMore, renderListFooter]);

  return (
    <FlatList
      {...DEFAULT_PERF}
      {...performanceOverrides}
      {...flatListProps}
      data={displayData}
      extraData={listExtraData}
      ref={flatListRef}
      onScroll={handleScroll}
      scrollEventThrottle={16}
      ListFooterComponent={ListFooter}
    />
  );
});

export const ScrollPaginatedFlatList = ScrollPaginatedFlatListInner as <T>(
  props: ScrollPaginatedFlatListProps<T> & { ref?: React.Ref<ScrollPaginatedFlatListHandle<T>> },
) => React.ReactElement;

const styles = StyleSheet.create({
  footerLoading: {
    paddingVertical: vs(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
