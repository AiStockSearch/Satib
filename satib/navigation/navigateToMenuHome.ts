import type { NavigationProp } from '@react-navigation/native';

import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList } from '@/navigation/types';

type AppNavigation = NavigationProp<AppStackParamList>;

export function navigateToMenuHome(appNavigation: Pick<AppNavigation, 'navigate'>): void {
  appNavigation.navigate(APP_ROUTER.Menu, { screen: APP_ROUTER.MenuHome });
}

