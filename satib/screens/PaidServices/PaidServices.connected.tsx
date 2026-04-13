import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useMemo } from 'react';
import { useTheme } from '@shopify/restyle';

import type { AppStackParamList } from '@/navigation/types';
import type { AppRestyleTheme } from '@/theme';

import { PaidServicesView } from './PaidServices.screen';

export function PaidServicesScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [navigation]);

  const viewProps = useMemo(
    () => ({
      screenBg: colors.settingsScreenCanvas,
      title: i18n._(t`Платные услуги`),
      stubMessage: i18n._(t`Здесь будет выбор пакетов и оплата (демо).`),
      onPressBack,
    }),
    [colors.settingsScreenCanvas, i18n, onPressBack],
  );

  return <PaidServicesView {...viewProps} />;
}
