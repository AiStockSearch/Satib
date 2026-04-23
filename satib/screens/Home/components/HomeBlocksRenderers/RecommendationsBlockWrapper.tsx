import React from 'react';

import { HomeRecommendationsGrid } from '@/components/Organisms/HomeRecommendationsGrid';
import { WrapperOverlayScreenState } from '@/components/Organisms/ScreenOverlayState/wrapper/WrapperOverlayScreenState';
import { resolveOverlayMode } from '@/components/Organisms/ScreenOverlayState/wrapper/resolveOverlayMode';

type Props = {
  title: string;
  items: Parameters<typeof HomeRecommendationsGrid>[0]['items'];
  onPressItem: Parameters<typeof HomeRecommendationsGrid>[0]['onPressItem'];
  recommendationsFavorite: Parameters<typeof HomeRecommendationsGrid>[0]['recommendationsFavorite'];
  status: {
    isLoading: boolean;
    isError: boolean;
    isEmpty: boolean;
  };
};

export function RecommendationsBlockWrapper({
  title,
  items,
  onPressItem,
  recommendationsFavorite,
  status,
}: Props) {
  const mode = resolveOverlayMode({
    hasData: items.length > 0,
    isInitialLoading: status.isLoading && items.length === 0,
    isRefreshing: false,
    isError: status.isError,
    isEmpty: status.isEmpty,
  });

  return (
    <WrapperOverlayScreenState
      mode={mode}
      title={{
        initialLoading: { title: 'Загрузка рекомендаций', subtitle: 'Подбираем объявления для вас' },
        error: { title: 'Не удалось загрузить рекомендации', subtitle: 'Попробуйте обновить экран позже' },
        empty: { title: 'Рекомендации пока пусты', subtitle: 'Вернитесь чуть позже' },
      }}
      withErrorBoundary
    >
      <HomeRecommendationsGrid
        title={title}
        items={items}
        onPressItem={onPressItem}
        recommendationsFavorite={recommendationsFavorite}
      />
    </WrapperOverlayScreenState>
  );
}
