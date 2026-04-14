import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useLingui } from '@lingui/react';
import { useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { formatSumAmount } from '@/components/Modal/PaymentMethodModal/PaymentMethodModal.utils';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import type { AppRestyleTheme } from '@/theme';

import { PAID_SERVICES_MOCK_PACKAGES } from '@/screens/PaidServices/domain/paidServicesMockPackages';
import { usePaidServicesFlow } from '@/screens/PaidServices/flow/PaidServicesFlowContext';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';
import type { PaidServicesStackParamList } from '@/screens/PaidServices/flow/PaidServicesFlowParamList';
import type { PaidServicesSelectableRowVm } from '@/screens/PaidServices/PaidServices.types';

import { useCustomTeams } from './hooks/useCustomTeams';
import { PaidServicesPackagesView } from './PaidServicesPackages.screen';

export function PaidServicesPackagesScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<PaidServicesStackParamList>>();
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  const insets = useSafeAreaInsets();
  const { state, dispatch } = usePaidServicesFlow();
  const { selectedPackageId, termsAccepted } = state.packages;
  const customTeams = useCustomTeams();

  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
      return () => showBottomTabs();
    }, [hideBottomTabs, showBottomTabs])
  );

  const selectedPackage = useMemo(
    () =>
      PAID_SERVICES_MOCK_PACKAGES.find((p) => p.id === selectedPackageId) ??
      PAID_SERVICES_MOCK_PACKAGES[1],
    [selectedPackageId]
  );

  const packageRows: PaidServicesSelectableRowVm[] = useMemo(
    () =>
      PAID_SERVICES_MOCK_PACKAGES.map((p) => ({
        id: p.id,
        title: customTeams.packageTitle(p.adsCount),
        discountLabel: `−${p.discountPercent}%`,
        totalFormatted: formatSumAmount(i18n, p.totalSom),
        perUnitFormatted: formatSumAmount(i18n, p.perAdSom),
        perUnitCaption: customTeams.perUnitCaptionPackages,
        selected: p.id === selectedPackageId,
      })),
    [customTeams, i18n, selectedPackageId]
  );

  const footerSummaryLeft = useMemo(
    () => customTeams.packageFooterSummary(selectedPackage.adsCount),
    [customTeams, selectedPackage.adsCount]
  );

  const footerTotalFormatted = useMemo(
    () => formatSumAmount(i18n, selectedPackage.totalSom),
    [i18n, selectedPackage.totalSom]
  );

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [navigation]);

  const onSelectRow = useCallback(
    (id: string) => {
      dispatch({ type: 'packages/set', payload: { selectedPackageId: id } });
    },
    [dispatch]
  );

  const onToggleTerms = useCallback(() => {
    dispatch({ type: 'packages/set', payload: { termsAccepted: !termsAccepted } });
  }, [dispatch, termsAccepted]);

  const onPressProceed = useCallback(() => {
    if (!termsAccepted) return;
    dispatch({ type: 'flowFlags/set', payload: { enteredPromotion: true } });
    navigation.navigate(PAID_SERVICES_FLOW_ROUTER.Promotion);
  }, [dispatch, navigation, termsAccepted]);

  const onPressTermsLink = useCallback(() => {
    showBriefHintToast(customTeams.termsNotAvailableToastMessage);
  }, [customTeams.termsNotAvailableToastMessage]);

  const viewProps = useMemo(
    () => ({
      screenBg: colors.settingsScreenCanvas,
      title: customTeams.title,
      sectionTitle: customTeams.sectionTitle,
      rows: packageRows,
      onSelectRow,
      promoBannerMessage: customTeams.promoBannerMessage,
      termsLinkLabel: customTeams.termsLinkLabel,
      onPressTermsLink,
      footerSummaryLeft,
      footerTotalFormatted,
      proceedLabel: customTeams.proceedLabel,
      proceedDisabled: !termsAccepted,
      onPressProceed,
      termsCheckboxLabel: customTeams.termsCheckboxLabel,
      termsAccepted,
      onToggleTerms,
      bottomInset: insets.bottom,
      onPressBack,
    }),
    [
      colors.settingsScreenCanvas,
      footerSummaryLeft,
      footerTotalFormatted,
      insets.bottom,
      onPressBack,
      onPressProceed,
      onPressTermsLink,
      onSelectRow,
      onToggleTerms,
      packageRows,
      customTeams,
      termsAccepted,
    ]
  );

  return <PaidServicesPackagesView {...viewProps} />;
}
