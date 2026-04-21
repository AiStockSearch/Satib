import { APP_ROUTER } from '@/constants/ROUTER';
import { uiLogInfo } from '@/core/logger';
import { rootNavigationRef } from '@/navigation/addons/navigationRef';
import type {
  AppStackParamList,
  ChatStackParamList, PlaceholderFeatureKey
} from '@/navigation/types';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { useCallback } from 'react';
import { Linking } from 'react-native';
import { MenuNavigation } from './MenuHome.connected';

export const useActionHooks = () => {
  const navigation = useNavigation<MenuNavigation>();
  const goToAppRoute = useCallback(
    <T extends keyof AppStackParamList>(routeName: T, params?: AppStackParamList[T]) => {
      uiLogInfo('ui.action', {
        actionId: 'menu_home.app_route.navigate',
        screen: 'MenuHome',
        target: 'MenuRow',
        routeName: String(routeName),
      });
      if (!rootNavigationRef.isReady()) return;
      rootNavigationRef.dispatch(
        CommonActions.navigate('App', {
          screen: routeName as never,
          params: params as never,
        })
      );
    },
    []
  );

  const goToChatRoute = useCallback(
    <T extends keyof ChatStackParamList>(routeName: T, params?: ChatStackParamList[T]) => {
      uiLogInfo('ui.action', {
        actionId: 'menu_home.chat_route.navigate',
        screen: 'MenuHome',
        target: 'MenuRow',
        routeName: String(routeName),
      });
      if (!rootNavigationRef.isReady()) return;
      rootNavigationRef.dispatch(
        CommonActions.navigate('App', {
          screen: APP_ROUTER.Chats,
          params: {
            screen: routeName as never,
            params: params as never,
          },
        })
      );
    },
    []
  );

  const goToPlaceholder = useCallback(
    (feature: PlaceholderFeatureKey, title: string, description?: string) => {
      uiLogInfo('ui.action', {
        actionId: 'menu_home.placeholder.navigate',
        screen: 'MenuHome',
        target: 'MenuRow',
        feature,
      });
      navigation.navigate(APP_ROUTER.Placeholder, { feature, title, description });
    },
    []
  );


  const onPressBack = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'menu_home.back.press',
      screen: 'MenuHome',
      target: 'HeaderBack',
    });
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    goToAppRoute(APP_ROUTER.Home);
  }, [goToAppRoute, navigation]);


  const onPressSupportCall = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'menu_home.support_call.press',
      screen: 'MenuHome',
      target: 'SupportPhone',
    });
    // eslint-disable-next-line lingui/no-unlocalized-strings
    const url = 'tel:+998711205500';
    void (async () => {
      try {
        await Linking.openURL(url);
      } catch {
        // На некоторых устройствах canOpenURL/openURL может отклоняться политикой платформы.
        // Здесь не показываем ошибку, чтобы не ломать UX меню.
      }
    })();
  }, []);

  return {
    goToAppRoute,
    goToChatRoute,
    goToPlaceholder,
    onPressBack,
    onPressSupportCall
  };
};
