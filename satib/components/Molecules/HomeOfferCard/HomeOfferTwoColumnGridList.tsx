import { FlashList, type FlashListProps } from '@shopify/flash-list';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import type { FlatListProps, StyleProp, ViewStyle } from 'react-native';
import { FlatList, Platform, UIManager } from 'react-native';

import { HOME_OFFER_GRID_FLASH_ESTIMATED_ITEM_SIZE } from './homeOfferCardGrid.constants';

/**
 * Нативный `AutoLayoutView` из `@shopify/flash-list` есть только в dev/production-сборке с линковкой
 * (prebuild + pod install / rebuild). В Expo Go и без пересборки — `false`.
 */
export function isHomeOfferFlashListNativeAvailable(): boolean {
  if (Platform.OS === 'web') {
    return false;
  }
  try {
    return UIManager.getViewManagerConfig('AutoLayoutView') != null;
  } catch {
    return false;
  }
}

const FLASH_LIST_NATIVE_LINKED = isHomeOfferFlashListNativeAvailable();

export type HomeOfferTwoColumnGridListProps<T extends HomeSectionItem> = Omit<
  FlashListProps<T>,
  'estimatedItemSize' | 'renderItem'
> & {
  estimatedItemSize?: number;
  renderItem: FlashListProps<T>['renderItem'];
  /** Только при фолбэке на `FlatList` + `numColumns` > 1. */
  columnWrapperStyle?: StyleProp<ViewStyle>;
};

/**
 * Сетка 2 колонки: FlashList при наличии натива, иначе оптимизированный FlatList (без краша в Expo Go).
 *
 * Важно: вложенный список с `scrollEnabled={false}` внутри родительского вертикального скролла
 * (например блок рекомендаций в `SectionList`) с FlashList даёт некорректную сетку `numColumns`
 * (часто одна колонка). В этом случае принудительно используем `FlatList`.
 */
export function HomeOfferTwoColumnGridList<T extends HomeSectionItem>({
  estimatedItemSize = HOME_OFFER_GRID_FLASH_ESTIMATED_ITEM_SIZE,
  columnWrapperStyle,
  renderItem,
  scrollEnabled = true,
  ...rest
}: HomeOfferTwoColumnGridListProps<T>) {
  // На iOS в ряде экранов FlashList с numColumns даёт нестабильную раскладку (одна колонка / битая ширина).
  // Для стабильного двухколоночного UX используем FlatList, Android оставляем на FlashList.
  const useFlashList = Platform.OS === 'android' && FLASH_LIST_NATIVE_LINKED && scrollEnabled !== false;

  if (useFlashList) {
    return (
      <FlashList<T>
        estimatedItemSize={estimatedItemSize}
        renderItem={renderItem}
        scrollEnabled={scrollEnabled}
        {...rest}
      />
    );
  }

  return (
    <FlatList
      {...(rest as FlatListProps<T>)}
      renderItem={renderItem as FlatListProps<T>['renderItem']}
      scrollEnabled={scrollEnabled}
      initialNumToRender={8}
      maxToRenderPerBatch={8}
      windowSize={5}
      columnWrapperStyle={columnWrapperStyle}
    />
  );
}
