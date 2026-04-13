import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useMemo } from 'react';
import { useTheme } from '@shopify/restyle';

import type { AppStackParamList } from '@/navigation/types';
import type { AppRestyleTheme } from '@/theme';

import { PaidServicesSuccessView } from './PaidServicesSuccess.screen';

const MOCK_ORDER_REF = '#123456';

export function PaidServicesSuccessScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [navigation]);

  const onPressDone = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [navigation]);

  const viewProps = useMemo(
    () => ({
      screenBg: colors.settingsScreenCanvas,
      title: i18n._(t`Оплата`),
      headline: i18n._(t`Заказ успешно оформлен!`),
      detailMessage: i18n._(t`Детали отправлены на вашу электронную почту.`),
      orderLabel: i18n._(t`Номер заказа:`),
      orderRef: MOCK_ORDER_REF,
      doneLabel: i18n._(t`Готово`),
      onPressBack,
      onPressDone,
    }),
    [colors.settingsScreenCanvas, i18n, onPressBack, onPressDone],
  );

  return <PaidServicesSuccessView {...viewProps} />;
}
