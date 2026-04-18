import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';

import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList } from '@/navigation/types';
import type { AppRestyleTheme } from '@/theme';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import { uiLogInfo } from '@/core/logger';
import { runtimeSafeScreenDefaults, withRuntimeSafeScreen } from '@/core/runtime';
import { usePaidServicesFlow } from '@/screens/PaidServices/flow/PaidServicesFlowContext';

import { PaidServicesSuccessView } from './PaidServicesSuccess.screen';
import type { PaidServicesSuccessVariant } from './PaidServicesSuccess.types';

const MOCK_ORDER_REF = '#123456';

function PaidServicesSuccessScreenBase() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { state } = usePaidServicesFlow();

  const successVariant: PaidServicesSuccessVariant = state.flowFlags.lastPaidServicesSuccessVariant;
  const lastPromotedAdId = state.flowFlags.lastPromotedAdId;

  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
      return () => showBottomTabs();
    }, [hideBottomTabs, showBottomTabs]),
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

  const onPressPromotionSinglePrimary = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_success.promotion_single.primary.press',
      screen: 'PaidServicesSuccess',
      target: 'PromotionSinglePrimary',
    });
    if (lastPromotedAdId) {
      navigation.navigate(APP_ROUTER.Details, { itemId: lastPromotedAdId });
      return;
    }
    navigation.navigate(APP_ROUTER.Advertisement);
  }, [lastPromotedAdId, navigation]);

  const onPressPromotionSingleSecondary = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_success.promotion_single.secondary.press',
      screen: 'PaidServicesSuccess',
      target: 'PromotionSingleSecondary',
    });
    navigation.navigate(APP_ROUTER.Advertisement);
  }, [navigation]);

  const onPressPromotionPackagePrimary = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_success.promotion_package.primary.press',
      screen: 'PaidServicesSuccess',
      target: 'PromotionPackagePrimary',
    });
    navigation.navigate(APP_ROUTER.CreateListing, {});
  }, [navigation]);

  const onPressPromotionPackageSecondary = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_success.promotion_package.secondary.press',
      screen: 'PaidServicesSuccess',
      target: 'PromotionPackageSecondary',
    });
    navigation.navigate(APP_ROUTER.Home, { screen: APP_ROUTER.HomeFeed });
  }, [navigation]);

  useFocusEffect(
    useCallback(() => {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_success.open',
        screen: 'PaidServicesSuccess',
        target: 'Screen',
        successVariant: successVariant ?? 'default',
      });
      return () => {
        uiLogInfo('ui.action', {
          actionId: 'paid_services_success.close',
          screen: 'PaidServicesSuccess',
          target: 'Screen',
        });
      };
    }, [successVariant]),
  );

  const headline = useMemo(() => {
    if (successVariant === 'promotion_single') {
      return i18n._(t`Продвижение запущено`);
    }
    if (successVariant === 'promotion_package') {
      return i18n._(t`Пакет объявлений оплачен`);
    }
    return i18n._(t`Заказ успешно оформлен!`);
  }, [i18n, successVariant]);

  const viewProps = useMemo(
    () => ({
      bottomInset: insets.bottom,
      screenBg: colors.settingsScreenCanvas,
      title: i18n._(t`Оплата`),
      successVariant,
      headline,
      detailMessage: i18n._(t`Детали отправлены на вашу электронную почту.`),
      orderLabel: i18n._(t`Номер заказа:`),
      orderRef: MOCK_ORDER_REF,
      goProfileLabel: i18n._(t`В профиль`),
      goHomeLabel: i18n._(t`На главную`),
      promotionSinglePrimaryLabel: i18n._(t`Перейти к объявлению`),
      promotionSingleSecondaryLabel: i18n._(t`Мои объявления`),
      promotionPackagePrimaryLabel: i18n._(t`Разместить объявление`),
      promotionPackageSecondaryLabel: i18n._(t`Вернуться на главную`),
      onPressBack,
      onPressGoProfile,
      onPressGoHome,
      onPressPromotionSinglePrimary,
      onPressPromotionSingleSecondary,
      onPressPromotionPackagePrimary,
      onPressPromotionPackageSecondary,
    }),
    [
      colors.settingsScreenCanvas,
      headline,
      i18n,
      insets.bottom,
      onPressBack,
      onPressGoHome,
      onPressGoProfile,
      onPressPromotionPackagePrimary,
      onPressPromotionPackageSecondary,
      onPressPromotionSinglePrimary,
      onPressPromotionSingleSecondary,
      successVariant,
    ],
  );

  return <PaidServicesSuccessView {...viewProps} />;
}

export const PaidServicesSuccessScreen = withRuntimeSafeScreen(PaidServicesSuccessScreenBase, {
  ...runtimeSafeScreenDefaults,
  screenName: 'PaidServicesSuccess',
  fallbackTitle: 'Paid services success runtime crash',
  alertTitle: 'Paid services success runtime crash',
});
