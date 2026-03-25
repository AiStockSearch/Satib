import { useCallback } from 'react';

import { APP_ROUTER } from '@/constants/ROUTER';

import type { HomeCategory, HomeSectionItem } from '../Home.types';

type Navigate = (screen: string, params?: unknown) => void;

export function useHomeNavigationHandlers(navigate: Navigate) {
  const onPressItem = useCallback(
    (item: HomeSectionItem) => {
      navigate(APP_ROUTER.Details, {
        itemId: item.id,
        title: item.title,
      });
    },
    [navigate]
  );

  const onPressCategory = useCallback(
    (category: HomeCategory) => {
      if (category.id === 'cat-real-estate') {
        navigate(APP_ROUTER.RealEstateCategory);
        return;
      }

      navigate(APP_ROUTER.Details, {
        itemId: category.offer.id,
        title: category.offer.title,
      });
    },
    [navigate]
  );

  const onPressNotifications = useCallback(() => {
    navigate(APP_ROUTER.Notifications);
  }, [navigate]);

  return {
    onPressItem,
    onPressCategory,
    onPressNotifications,
  };
}
