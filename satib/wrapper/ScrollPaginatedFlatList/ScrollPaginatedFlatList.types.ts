import type { ReactNode } from 'react';
import type { FlatList, FlatListProps, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

export type ScrollPaginatedFlatListPerformanceProps<T> = Pick<
  FlatListProps<T>,
  'initialNumToRender' | 'maxToRenderPerBatch' | 'windowSize' | 'removeClippedSubviews' | 'getItemLayout'
>;

/** Императивный API: после ответа сервера добавить строки и снять нижний лоудер. */
export type ScrollPaginatedFlatListHandle<T = unknown> = {
  appendItems: (items: T[]) => void;
  /** Ошибка сети / отмена: скрыть лоудер без добавления строк. */
  cancelLoadMore: () => void;
  getFlatList: () => FlatList<T> | null;
};

export type ScrollPaginatedFlatListProps<T> = Omit<FlatListProps<T>, 'ref' | 'onScroll'> & {
  /**
   * Pull-to-refresh сверху: те же пропы, что у `FlatList` — `refreshing`, `onRefresh`, при необходимости `refreshControl`.
   * После успешного обновления передайте **новую ссылку** на `data`, чтобы сбросить внутренний буфер `appendItems`
   * (см. `useEffect` по смене `data` в компоненте).
   */
  /**
   * Вызывается, когда до низа контента остаётся не более `loadMoreDistanceFromBottomPx` px.
   * В этот момент уже показан нижний лоудер; после ответа вызовите `ref.appendItems(...)` или `ref.cancelLoadMore()`.
   */
  onLoadMore?: () => void;
  /** Если `false`, подгрузка не запускается. */
  hasMore?: boolean;
  /** Расстояние от низа видимой области до конца контента (px), при котором стартует подгрузка. По умолчанию 200. */
  loadMoreDistanceFromBottomPx?: number;
  /** Выход из зоны подгрузки (px), чтобы снова можно было триггернуть после скролла вверх. По умолчанию 280. */
  loadMoreExitDistancePx?: number;
  /** Подмешиваются к дефолтам производительности. */
  performanceOverrides?: ScrollPaginatedFlatListPerformanceProps<T>;
  /** Футер с доступом к актуальному числу элементов (включая добавленные через `appendItems`). */
  renderListFooter?: (ctx: { itemCount: number }) => ReactNode;
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
};
