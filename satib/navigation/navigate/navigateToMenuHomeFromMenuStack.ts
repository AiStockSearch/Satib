import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { APP_ROUTER } from '@/constants/ROUTER';
import { rootNavigationRef } from '@/navigation/addons/navigationRef';

import type { AppStackParamList, MenuStackParamList } from '../types';
import { navigateToMenuHome } from './navigateToMenuHome';

export type MenuStackNavigation = Pick<
  NativeStackNavigationProp<MenuStackParamList>,
  'canGoBack' | 'goBack' | 'getParent'
>;

type AppNavigation = NativeStackNavigationProp<AppStackParamList>;

/**
 * Back-обработчик для экранов Menu стека:
 * - если есть back — goBack()
 * - иначе надёжно “прыгнуть” на таб Menu и открыть MenuHome (через root ref или parent)
 */
export function navigateToMenuHomeFromMenuStack(navigation: MenuStackNavigation): void {
  if (navigation.canGoBack()) {
    navigation.goBack();
    return;
  }

  if (rootNavigationRef.isReady()) {
    rootNavigationRef.navigate(
      'App',
      {
        screen: APP_ROUTER.Menu,
        params: { screen: APP_ROUTER.MenuHome },
      } as never
    );
    return;
  }

  const parent = navigation.getParent<AppNavigation>();
  if (parent) navigateToMenuHome({ navigate: parent.navigate });
}

