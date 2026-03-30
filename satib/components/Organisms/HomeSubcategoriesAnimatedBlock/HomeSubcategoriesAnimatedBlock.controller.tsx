import React from 'react';

import type { HomeCategory } from '@/screens/Home/Home.types';

import { HomeSubcategoriesAnimatedBlock } from './HomeSubcategoriesAnimatedBlock';
import type { HomeSubcategoriesAnimatedBlockStatus } from './HomeSubcategoriesAnimatedBlock';

export type HomeSubcategoriesAnimatedBlockControllerState = {
  visibleCount: number;
  status: HomeSubcategoriesAnimatedBlockStatus;
};

export type HomeSubcategoriesAnimatedBlockControllerHandle = {
  setVisibleCount: (count: number) => void;
  setStatus: (next: Partial<HomeSubcategoriesAnimatedBlockStatus>) => void;
  setScenario: (next: { visibleCount: number } & Partial<HomeSubcategoriesAnimatedBlockStatus>) => void;
  getState: () => HomeSubcategoriesAnimatedBlockControllerState;
};

export type HomeSubcategoriesAnimatedBlockControllerProps = {
  categories: HomeCategory[];
  onPressCategory: (category: HomeCategory) => void;
  loaderColor: string;
  testID?: string;
  initialVisibleCount?: number;
  initialStatus?: HomeSubcategoriesAnimatedBlockStatus;
};

export const HomeSubcategoriesAnimatedBlockController = React.forwardRef<
  HomeSubcategoriesAnimatedBlockControllerHandle,
  HomeSubcategoriesAnimatedBlockControllerProps
>(function HomeSubcategoriesAnimatedBlockController(
  {
    categories,
    onPressCategory,
    loaderColor,
    testID,
    initialVisibleCount = 3,
    initialStatus = { isLoading: false, isError: false, isEmpty: false },
  },
  ref
) {
  const [visibleCount, setVisibleCount] = React.useState(() => Math.max(0, initialVisibleCount));
  const [status, setStatusState] = React.useState<HomeSubcategoriesAnimatedBlockStatus>(initialStatus);

  const visibleCategories = React.useMemo(() => {
    return categories.slice(0, Math.max(0, visibleCount));
  }, [categories, visibleCount]);

  const setStatus = React.useCallback((next: Partial<HomeSubcategoriesAnimatedBlockStatus>) => {
    setStatusState((prev) => ({ ...prev, ...next }));
  }, []);

  const setScenario = React.useCallback(
    (next: { visibleCount: number } & Partial<HomeSubcategoriesAnimatedBlockStatus>) => {
      setVisibleCount(Math.max(0, next.visibleCount));
      setStatusState((prev) => ({
        ...prev,
        isLoading: Boolean(next.isLoading ?? prev.isLoading),
        isEmpty: Boolean(next.isEmpty ?? prev.isEmpty),
        isError: Boolean(next.isError ?? prev.isError),
      }));
    },
    []
  );

  React.useImperativeHandle(
    ref,
    () => ({
      setVisibleCount: (count: number) => setVisibleCount(Math.max(0, count)),
      setStatus,
      setScenario,
      getState: () => ({ visibleCount, status }),
    }),
    [setScenario, setStatus, status, visibleCount]
  );

  return (
    <HomeSubcategoriesAnimatedBlock
      testID={testID}
      categories={visibleCategories}
      status={status}
      onPressCategory={onPressCategory}
      loaderColor={loaderColor}
    />
  );
});

