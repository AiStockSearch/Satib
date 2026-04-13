import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useMemo } from 'react';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';
import type { PaidServicesStackParamList } from '@/screens/PaidServices/flow/PaidServicesFlowParamList';

import { PaidServicesPromotionAdSelectView } from './PaidServicesPromotionAdSelect.screen';

export function PaidServicesPromotionAdSelectScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<PaidServicesStackParamList>>();
  const route = useRoute<RouteProp<PaidServicesStackParamList, 'PaidServicesPromotionAdSelect'>>();
  const { packageId, promotionDraft } = route.params;

  const onPressBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const onPressMockSuccess = useCallback(() => {
    navigation.navigate(PAID_SERVICES_FLOW_ROUTER.Success);
  }, [navigation]);

  const promotionDraftSummary = useMemo(() => JSON.stringify(promotionDraft), [promotionDraft]);

  const viewProps = useMemo(
    () => ({
      screenBg: colors.settingsScreenCanvas,
      title: i18n._(t`Продвижение — выбор объявления`),
      packageId,
      promotionDraftSummary,
      mockSuccessLabel: i18n._(t`К успеху (мок)`),
      onPressBack,
      onPressMockSuccess,
    }),
    [
      colors.settingsScreenCanvas,
      i18n,
      onPressBack,
      onPressMockSuccess,
      packageId,
      promotionDraftSummary,
    ],
  );

  return <PaidServicesPromotionAdSelectView {...viewProps} />;
}
