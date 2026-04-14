import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import { useCallback, useEffect, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { formatSumAmount } from '@/components/Modal/PaymentMethodModal/PaymentMethodModal.utils';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import type { AppRestyleTheme } from '@/theme';

import { PAID_SERVICES_MOCK_PACKAGES } from '@/screens/PaidServices/domain/paidServicesMockPackages';
import { usePaidServicesFlow } from '@/screens/PaidServices/flow/PaidServicesFlowContext';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';
import type { PaidServicesStackParamList } from '@/screens/PaidServices/flow/PaidServicesFlowParamList';
import type { PaidServicesSelectableRowVm } from '@/screens/PaidServices/PaidServices.types';
import { uiLogInfo } from '@/core/logger';
import { runtimeSafeScreenDefaults, withRuntimeSafeScreen } from '@/core/runtime';

import { useCustomStyle } from './hooks/useCustomStyle';
import { useCustomText } from './hooks/useCustomTeams';
import { PaidServicesPackagesView } from './PaidServicesPackages.screen';

function PaidServicesPackagesScreenBase() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<PaidServicesStackParamList>>();
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  const insets = useSafeAreaInsets();
  const { state, dispatch } = usePaidServicesFlow();
  const { selectedPackageId, termsAccepted } = state.packages;
  const customText = useCustomText();

  useEffect(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_packages.open',
      screen: 'PaidServicesPackages',
      target: 'Screen',
      selectedPackageId,
      termsAccepted,
    });
    return () => {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_packages.close',
        screen: 'PaidServicesPackages',
        target: 'Screen',
      });
    };
    // Open/close and screen-level diagnostics are tracked once per mount.
  }, []);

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

  useEffect(() => {
    const selectedExists = PAID_SERVICES_MOCK_PACKAGES.some((p) => p.id === selectedPackageId);
    if (selectedExists) return;
    uiLogInfo('ui.action', {
      actionId: 'paid_services_packages.selection.fallback_applied',
      screen: 'PaidServicesPackages',
      target: 'PackageSelection',
      selectedPackageId,
      fallbackPackageId: PAID_SERVICES_MOCK_PACKAGES[1]?.id,
    });
  }, [selectedPackageId]);

  const packageRows: PaidServicesSelectableRowVm[] = useMemo(
    () =>
      PAID_SERVICES_MOCK_PACKAGES.map((p) => ({
        id: p.id,
        title: customText.packageTitle(p.adsCount),
        discountLabel: `−${p.discountPercent}%`,
        totalFormatted: formatSumAmount(i18n, p.totalSom),
        perUnitFormatted: formatSumAmount(i18n, p.perAdSom),
        perUnitCaption: customText.perUnitCaptionPackages,
        selected: p.id === selectedPackageId,
      })),
    [customText, i18n, selectedPackageId]
  );

  const footerSummaryLeft = useMemo(
    () => customText.packageFooterSummary(selectedPackage.adsCount),
    [customText, selectedPackage.adsCount]
  );

  const footerTotalFormatted = useMemo(
    () => formatSumAmount(i18n, selectedPackage.totalSom),
    [i18n, selectedPackage.totalSom]
  );

  const onPressBack = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_packages.back.press',
      screen: 'PaidServicesPackages',
      target: 'HeaderBack',
    });
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [navigation]);

  const onSelectRow = useCallback(
    (id: string) => {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_packages.package.select',
        screen: 'PaidServicesPackages',
        target: 'PackageRow',
        packageId: id,
      });
      dispatch({ type: 'packages/set', payload: { selectedPackageId: id } });
    },
    [dispatch]
  );

  const onToggleTerms = useCallback(() => {
    const nextTermsAccepted = !termsAccepted;
    uiLogInfo('ui.action', {
      actionId: 'paid_services_packages.terms.toggle',
      screen: 'PaidServicesPackages',
      target: 'TermsCheckbox',
      nextTermsAccepted,
    });
    dispatch({ type: 'packages/set', payload: { termsAccepted: !termsAccepted } });
  }, [dispatch, termsAccepted]);

  const onPressProceed = useCallback(() => {
    if (!termsAccepted) {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_packages.proceed.blocked_terms_unchecked',
        screen: 'PaidServicesPackages',
        target: 'ProceedButton',
      });
      return;
    }
    uiLogInfo('ui.action', {
      actionId: 'paid_services_packages.proceed.press',
      screen: 'PaidServicesPackages',
      target: 'ProceedButton',
      selectedPackageId,
    });
    dispatch({ type: 'flowFlags/set', payload: { enteredPromotion: true } });
    navigation.navigate(PAID_SERVICES_FLOW_ROUTER.Promotion);
  }, [dispatch, navigation, selectedPackageId, termsAccepted]);

  const onPressTermsLink = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_packages.terms_link.press',
      screen: 'PaidServicesPackages',
      target: 'TermsLink',
    });
    showBriefHintToast(customText.termsNotAvailableToastMessage);
  }, [customText.termsNotAvailableToastMessage]);

  const copy = useMemo(
    () => ({
      title: customText.title,
      sectionTitle: customText.sectionTitle,
      termsLinkLabel: customText.termsLinkLabel,
      footerSummaryLeft,
      footerTotalFormatted,
      proceedLabel: customText.proceedLabel,
      termsCheckboxLabel: customText.termsCheckboxLabel,
    }),
    [customText, footerSummaryLeft, footerTotalFormatted]
  );

  const customStyles = useCustomStyle(colors.settingsScreenCanvas);

  const stateModel = useMemo(() => ({ status: 'content' as const }), []);

  const viewProps = useMemo(
    () => ({
      copy,
      customStyles,
      stateModel,
      rows: packageRows,
      onSelectRow,
      promoBannerMessage: customText.promoBannerMessage,
      onPressTermsLink,
      proceedDisabled: !termsAccepted,
      onPressProceed,
      termsAccepted,
      onToggleTerms,
      bottomInset: insets.bottom,
      onPressBack,
    }),
    [
      copy,
      customStyles,
      colors.settingsScreenCanvas,
      customText.promoBannerMessage,
      insets.bottom,
      onPressBack,
      onPressProceed,
      onPressTermsLink,
      onSelectRow,
      onToggleTerms,
      packageRows,
      stateModel,
      termsAccepted,
    ]
  );

  return <PaidServicesPackagesView {...viewProps} />;
}

export const PaidServicesPackagesScreen = withRuntimeSafeScreen(PaidServicesPackagesScreenBase, {
  ...runtimeSafeScreenDefaults,
  screenName: 'PaidServicesPackages',
  fallbackTitle: 'Paid services packages runtime crash',
  alertTitle: 'Paid services packages runtime crash',
});
