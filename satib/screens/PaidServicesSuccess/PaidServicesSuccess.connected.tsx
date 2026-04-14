import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';

import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList } from '@/navigation/types';
import type { AppRestyleTheme } from '@/theme';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import { useFocusEffect } from '@react-navigation/native';
import { uiLogInfo } from '@/core/logger';
import { runtimeSafeScreenDefaults, withRuntimeSafeScreen } from '@/core/runtime';

import { PaidServicesSuccessView } from './PaidServicesSuccess.screen';

const MOCK_ORDER_REF = '#123456';

function PaidServicesSuccessScreenBase() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
      return () => showBottomTabs();
    }, [hideBottomTabs, showBottomTabs])
  );

  const onPressBack = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_success.back.press',
      screen: 'PaidServicesSuccess',
      target: 'HeaderBack',
    });
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [navigation]);

  const onPressGoProfile = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_success.go_profile.press',
      screen: 'PaidServicesSuccess',
      target: 'GoProfileButton',
    });
    navigation.navigate(APP_ROUTER.Profile);
  }, [navigation]);

  const onPressGoHome = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_success.go_home.press',
      screen: 'PaidServicesSuccess',
      target: 'GoHomeButton',
    });
    navigation.navigate(APP_ROUTER.Home, { screen: APP_ROUTER.HomeFeed });
  }, [navigation]);

  useFocusEffect(
    useCallback(() => {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_success.open',
        screen: 'PaidServicesSuccess',
        target: 'Screen',
      });
      return () => {
        uiLogInfo('ui.action', {
          actionId: 'paid_services_success.close',
          screen: 'PaidServicesSuccess',
          target: 'Screen',
        });
      };
    }, [])
  );

  const viewProps = useMemo(
    () => ({
      bottomInset: insets.bottom,
      screenBg: colors.settingsScreenCanvas,
      title: i18n._(t`Оплата`),
      headline: i18n._(t`Заказ успешно оформлен!`),
      detailMessage: i18n._(t`Детали отправлены на вашу электронную почту.`),
      orderLabel: i18n._(t`Номер заказа:`),
      orderRef: MOCK_ORDER_REF,
      goProfileLabel: i18n._(t`В профиль`),
      goHomeLabel: i18n._(t`На главную`),
      onPressBack,
      onPressGoProfile,
      onPressGoHome,
    }),
    [colors.settingsScreenCanvas, i18n, insets.bottom, onPressBack, onPressGoHome, onPressGoProfile],
  );

  return <PaidServicesSuccessView {...viewProps} />;
}

export const PaidServicesSuccessScreen = withRuntimeSafeScreen(PaidServicesSuccessScreenBase, {
  ...runtimeSafeScreenDefaults,
  screenName: 'PaidServicesSuccess',
  fallbackTitle: 'Paid services success runtime crash',
  alertTitle: 'Paid services success runtime crash',
});
