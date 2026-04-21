import { CommonActions } from '@react-navigation/native';

import { APP_ROUTER } from '@/constants/ROUTER';
import { ensureBottomTabsVisible } from '@/utils/bottomTabsVisibilityLock';

import { rootNavigationRef } from '../addons/navigationRef';

/**
 * Сбрасывает root-стек: только `App` с открытой «Главной».
 * Нужен после входа (закрыть Auth) и после выхода (гость не должен оставаться на Профиле).
 */
export function resetRootToAppHome(): void {
  if (!rootNavigationRef.isReady()) return;
  rootNavigationRef.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [
        {
          name: 'App',
          state: {
            index: 0,
            routes: [{ name: APP_ROUTER.Home }],
          },
        },
      ],
    })
  );
  ensureBottomTabsVisible();
}

/**
 * После входа возвращает корень в `App` (стек Auth больше не перекрывает приложение).
 * Раньше Root переключал App/Auth по `isSignedIn`; теперь оба экрана в одном стеке.
 */
export function navigateToAppAfterSignIn(): void {
  resetRootToAppHome();
}
