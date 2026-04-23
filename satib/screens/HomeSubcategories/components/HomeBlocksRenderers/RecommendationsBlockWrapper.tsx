import {
  HomeRecommendationsGrid,
  type HomeRecommendationsGridProps,
} from '@/components/Organisms/HomeRecommendationsGrid';
import { WrapperOverlayScreenState } from '@/components/Organisms/ScreenOverlayState/wrapper/WrapperOverlayScreenState';
import { resolveOverlayMode } from '@/components/Organisms/ScreenOverlayState/wrapper/resolveOverlayMode';
type Props = Pick<
  HomeRecommendationsGridProps,
  'title' | 'items' | 'onPressItem' | 'recommendationsFavorite'
> & {
  emptyText: string;
  emptyDescription: string;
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
  emptyText,
  emptyDescription,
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
        initialLoading: {
          title: 'Загрузка рекомендаций',
          subtitle: 'Подбираем объявления для вас',
        },
        error: {
          title: 'Не удалось загрузить рекомендации',
          subtitle: 'Попробуйте обновить экран позже',
        },
        empty: { title: 'Рекомендации пока пусты', subtitle: 'Вернитесь чуть позже' },
      }}
      withErrorBoundary
      customStyles={{
        width: '100%',
        height: 290,
        backgroundColor: 'red',
      }}
    >
      <HomeRecommendationsGrid
        title={title}
        items={items}
        onPressItem={onPressItem}
        recommendationsFavorite={recommendationsFavorite}
        emptyText={emptyText}
        emptyDescription={emptyDescription}
      />
    </WrapperOverlayScreenState>
  );
}
