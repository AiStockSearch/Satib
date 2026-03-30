import React, { memo } from 'react';

import type { HomeCategory } from '@/screens/Home/Home.types';
import { uiLogInfo } from '@/core/logger/uiLog';

import { HomeSubcategoriesAnimatedBlockController } from './HomeSubcategoriesAnimatedBlock.controller';
import type {
  HomeSubcategoriesAnimatedBlockControllerHandle,
  HomeSubcategoriesAnimatedBlockControllerProps,
} from './HomeSubcategoriesAnimatedBlock.controller';
import type { HomeSubcategoriesAnimatedBlockStatus } from './HomeSubcategoriesAnimatedBlock';

export type HomeSubcategoriesAnimatedBlockConnectedProps = {
  categories: HomeCategory[];
  onPressCategory: (category: HomeCategory) => void;
  loaderColor: string;
  testID?: string;

  /**
   * Императивное управление "сколько элементов показывать".
   * Если `null/undefined` — блок показывает все `categories`.
   */
  visibleCount?: number | null;

  /**
   * Императивный оверрайд статуса (можно дергать из Connected-слоя).
   * Если не задан — статус берется из `status`.
   */
  statusOverride?: Partial<HomeSubcategoriesAnimatedBlockStatus> | null;

  /**
   * Декларативный базовый статус (обычный вариант для прод-кода).
   */
  status: HomeSubcategoriesAnimatedBlockStatus;
};

export const HomeSubcategoriesAnimatedBlockConnected = memo(function HomeSubcategoriesAnimatedBlockConnected({
  categories,
  onPressCategory,
  loaderColor,
  testID,
  visibleCount,
  status,
  statusOverride,
}: HomeSubcategoriesAnimatedBlockConnectedProps) {
  const ctrlRef = React.useRef<HomeSubcategoriesAnimatedBlockControllerHandle | null>(null);
  const prevRef = React.useRef<{
    visibleCount: number;
    status: HomeSubcategoriesAnimatedBlockStatus;
    count: number;
  } | null>(null);

  // Инициализация для первого рендера.
  const initialVisibleCount = visibleCount ?? categories.length;
  const initialStatus = React.useMemo<HomeSubcategoriesAnimatedBlockStatus>(() => {
    return {
      ...status,
      ...(statusOverride ?? {}),
    };
  }, [status, statusOverride]);

  // Дальше управляем через ref, чтобы коннектор мог "дергать" видимый размер.
  React.useEffect(() => {
    const nextVisibleCount = visibleCount ?? categories.length;
    const nextStatus: HomeSubcategoriesAnimatedBlockStatus = { ...status, ...(statusOverride ?? {}) };
    ctrlRef.current?.setScenario({ visibleCount: nextVisibleCount, ...nextStatus });

    const heightMode =
      nextStatus.isError || nextStatus.isEmpty
        ? 'collapsed'
        : nextStatus.isLoading
          ? 'double'
          : nextVisibleCount <= 2
            ? 'single'
            : 'double';

    const prev = prevRef.current;
    const next = { visibleCount: nextVisibleCount, status: nextStatus, count: categories.length };
    const changed =
      !prev ||
      prev.visibleCount !== next.visibleCount ||
      prev.count !== next.count ||
      prev.status.isLoading !== next.status.isLoading ||
      prev.status.isEmpty !== next.status.isEmpty ||
      prev.status.isError !== next.status.isError;

    if (changed) {
      uiLogInfo('home.subcategories.state', {
        isLoading: nextStatus.isLoading,
        isEmpty: nextStatus.isEmpty,
        isError: nextStatus.isError,
        count: categories.length,
        visibleCount: nextVisibleCount,
        heightMode,
      });
    }

    if (prev && prev.visibleCount !== nextVisibleCount) {
      uiLogInfo('home.subcategories.action', { action: 'set_visible_count', visibleCount: nextVisibleCount });
    }

    prevRef.current = next;
  }, [categories.length, status, statusOverride, visibleCount]);

  const onPressCategoryWithLog = React.useCallback(
    (category: HomeCategory) => {
      uiLogInfo('home.subcategories.action', { action: 'tap_category', categoryId: category.id });
      onPressCategory(category);
    },
    [onPressCategory]
  );

  const controllerProps: HomeSubcategoriesAnimatedBlockControllerProps = {
    categories,
    onPressCategory: onPressCategoryWithLog,
    loaderColor,
    testID,
    initialVisibleCount,
    initialStatus,
  };

  return <HomeSubcategoriesAnimatedBlockController ref={ctrlRef} {...controllerProps} />;
});

