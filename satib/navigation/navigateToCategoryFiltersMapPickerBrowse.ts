import type { NavigationProp } from '@react-navigation/native';

import { APP_ROUTER } from '@/constants/ROUTER';
import { rootNavigationRef } from '@/navigation/navigationRef';

import type { AppStackParamList } from './types';

export type OpenCategoryFiltersMapPickerBrowseParams = {
  source: 'yandex' | 'webview';
  initialLat: number;
  initialLng: number;
  initialAddress?: string;
  browseReturnItemId: string;
  browseReturnTitle: string;
};

/**
 * Открыть map picker (browse-only) из App Stack (Details и т.д.): Home → CategoryFiltersMapPicker.
 * Через `rootNavigationRef` — устойчивее для вложенного стека, чем прямой `navigation.navigate` с некоторых экранов.
 */
export function navigateToCategoryFiltersMapPickerBrowse(
  navigation: NavigationProp<AppStackParamList>,
  params: OpenCategoryFiltersMapPickerBrowseParams
): void {
  const nestedParams = {
    ...params,
    browseOnly: true,
    hideCoordinateFields: true,
  } as const;

  if (rootNavigationRef.isReady()) {
    rootNavigationRef.navigate(
      'App',
      {
        screen: APP_ROUTER.Home,
        params: {
          screen: APP_ROUTER.CategoryFiltersMapPicker,
          params: nestedParams,
        },
      } as never
    );
    return;
  }

  navigation.navigate(
    APP_ROUTER.Home,
    {
      screen: APP_ROUTER.CategoryFiltersMapPicker,
      params: nestedParams,
    } as never
  );
}

