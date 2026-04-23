import React from 'react';
   
import { HomeSubcategoriesAnimatedBlockConnected } from '@/components/Organisms/HomeSubcategoriesAnimatedBlock';
import { WrapperOverlayScreenState } from '@/components/Organisms/ScreenOverlayState/wrapper/WrapperOverlayScreenState';
import { resolveOverlayMode } from '@/components/Organisms/ScreenOverlayState/wrapper/resolveOverlayMode';

type Props = {
  categories: Parameters<typeof HomeSubcategoriesAnimatedBlockConnected>[0]['categories'];
  status: Parameters<typeof HomeSubcategoriesAnimatedBlockConnected>[0]['status'];
  onPressCategory: Parameters<typeof HomeSubcategoriesAnimatedBlockConnected>[0]['onPressCategory'];
  loaderColor: string;
};

export function SubcategoriesBlockWrapper({ categories, status, onPressCategory, loaderColor }: Props) {
  const mode = resolveOverlayMode({
    hasData: categories.length > 0,
    isInitialLoading: status.isLoading && categories.length === 0,
    isRefreshing: false,
    isError: status.isError,
    isEmpty: status.isEmpty,
  });

  return (
    <WrapperOverlayScreenState
      mode={mode}
      title={{
        initialLoading: { title: 'Загрузка категорий', subtitle: 'Подождите, мы готовим разделы' },
        error: { title: 'Не удалось загрузить категории', subtitle: 'Попробуйте обновить экран позже' },
        empty: { title: 'Категории пока пусты', subtitle: 'Скоро здесь появятся новые разделы' },
      }}
      customStyles={{
        width: '100%',
        height: 290
      }}
      withErrorBoundary
    >
      <HomeSubcategoriesAnimatedBlockConnected
        categories={categories}
        status={status}
        onPressCategory={onPressCategory}
        loaderColor={loaderColor}
      />
    </WrapperOverlayScreenState>
  );
}
