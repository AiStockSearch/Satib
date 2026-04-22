import type { NavigationProp } from '@react-navigation/native';

import { APP_ROUTER } from '@/constants/ROUTER';

import type { AppStackParamList } from '../types';

export type OpenCategoryFiltersMapPickerBrowseParams = {
  source: 'webview';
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
    hideTopBarFilter: true,
  } as const;

  navigation.navigate(
    APP_ROUTER.Home,
    {
      screen: APP_ROUTER.CategoryFiltersMapPicker,
      params: nestedParams,
    } as never
  );
}

