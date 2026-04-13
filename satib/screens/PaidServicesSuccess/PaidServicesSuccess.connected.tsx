import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';

import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList } from '@/navigation/types';
import type { AppRestyleTheme } from '@/theme';

import { PaidServicesSuccessView } from './PaidServicesSuccess.screen';

const MOCK_ORDER_REF = '#123456';

export function PaidServicesSuccessScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [navigation]);

  const onPressGoProfile = useCallback(() => {
    navigation.navigate(APP_ROUTER.Profile);
  }, [navigation]);

  const onPressGoHome = useCallback(() => {
    navigation.navigate(APP_ROUTER.Home, { screen: APP_ROUTER.HomeFeed });
  }, [navigation]);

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
