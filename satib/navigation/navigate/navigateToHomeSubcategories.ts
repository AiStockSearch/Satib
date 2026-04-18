import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { APP_ROUTER } from '@/constants/ROUTER';
import type { HomeStackParamList } from '../types';

type HomeNavigation = NativeStackNavigationProp<HomeStackParamList>;

export type NavigateToHomeSubcategoriesParams = {
  categoryId: string;
  title: string;
};

export function navigateToHomeSubcategories(
  homeNavigation: Pick<HomeNavigation, 'push'>,
  params: NavigateToHomeSubcategoriesParams
): void {
  // Важно: используем push, чтобы drill-down в подкатегории создавал новый экран в стеке,
  // и кнопка Back возвращала на предыдущий уровень.
  homeNavigation.push(APP_ROUTER.HomeSubcategories, {
    categoryId: params.categoryId,
    title: params.title,
  });
}

