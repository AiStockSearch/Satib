import type { I18n } from '@lingui/core';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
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

import { PaidServicesPackagesView } from './PaidServicesPackages.screen';

function packageTitle(i18n: I18n, id: string): string {
  switch (id) {
    case 'pkg-1':
      return i18n._(t`1 объявление`);
    case 'pkg-2':
      return i18n._(t`2 объявления`);
    case 'pkg-3':
      return i18n._(t`3 объявления`);
    case 'pkg-4':
      return i18n._(t`5 объявлений`);
    case 'pkg-5':
      return i18n._(t`7 объявлений`);
    case 'pkg-6':
      return i18n._(t`10 объявлений`);
    case 'pkg-7':
      return i18n._(t`15 объявлений`);
    case 'pkg-8':
      return i18n._(t`30 объявлений`);
    default:
      return '';
  }
}

function packageFooterSummary(i18n: I18n, adsCount: number): string {
  switch (adsCount) {
    case 1:
      return i18n._(t`Итого за 1 объявление`);
    case 2:
      return i18n._(t`Итого за 2 объявления`);
    case 3:
      return i18n._(t`Итого за 3 объявления`);
    case 5:
      return i18n._(t`Итого за 5 объявлений`);
    case 7:
      return i18n._(t`Итого за 7 объявлений`);
    case 10:
      return i18n._(t`Итого за 10 объявлений`);
    case 15:
      return i18n._(t`Итого за 15 объявлений`);
    case 30:
      return i18n._(t`Итого за 30 объявлений`);
    default:
      return i18n._(t`Итого`);
  }
}

export function PaidServicesPackagesScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<PaidServicesStackParamList>>();
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  const insets = useSafeAreaInsets();
  const { state, dispatch } = usePaidServicesFlow();
  const { selectedPackageId, termsAccepted } = state.packages;

  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
      return () => showBottomTabs();
    }, [hideBottomTabs, showBottomTabs]),
  );

  const selectedPackage = useMemo(
    () => PAID_SERVICES_MOCK_PACKAGES.find((p) => p.id === selectedPackageId) ?? PAID_SERVICES_MOCK_PACKAGES[1],
    [selectedPackageId],
  );

  const perUnitCaptionPackages = i18n._(t`за объявление`);

  const packageRows: PaidServicesSelectableRowVm[] = useMemo(
    () =>
      PAID_SERVICES_MOCK_PACKAGES.map((p) => ({
        id: p.id,
        title: packageTitle(i18n, p.id),
        discountLabel: `−${p.discountPercent}%`,
        totalFormatted: formatSumAmount(i18n, p.totalSom),
        perUnitFormatted: formatSumAmount(i18n, p.perAdSom),
        perUnitCaption: perUnitCaptionPackages,
        selected: p.id === selectedPackageId,
      })),
    [i18n, perUnitCaptionPackages, selectedPackageId],
  );

  const footerSummaryLeft = useMemo(
    () => packageFooterSummary(i18n, selectedPackage.adsCount),
    [i18n, selectedPackage.adsCount],
  );

  const footerTotalFormatted = useMemo(
    () => formatSumAmount(i18n, selectedPackage.totalSom),
    [i18n, selectedPackage.totalSom],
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
    [dispatch],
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
    showBriefHintToast(i18n._(t`Условия пакета появятся после подключения контента.`));
  }, [i18n]);

  const viewProps = useMemo(
    () => ({
      screenBg: colors.settingsScreenCanvas,
      title: i18n._(t`Платные услуги`),
      sectionTitle: i18n._(t`Приобрести пакеты объявлений`),
      rows: packageRows,
      onSelectRow,
      promoBannerMessage: i18n._(t`Чем больше количество, тем дешевле`),
      termsLinkLabel: i18n._(t`Ознакомиться с условиями пакета объявлений`),
      onPressTermsLink,
      footerSummaryLeft,
      footerTotalFormatted,
      proceedLabel: i18n._(t`Перейти к продвижению`),
      proceedDisabled: !termsAccepted,
      onPressProceed,
      termsCheckboxLabel: i18n._(t`Ознакомлен(а) с условиями пакета объявлений`),
      termsAccepted,
      onToggleTerms,
      bottomInset: insets.bottom,
      onPressBack,
    }),
    [
      colors.settingsScreenCanvas,
      footerSummaryLeft,
      footerTotalFormatted,
      i18n,
      insets.bottom,
      onPressBack,
      onPressProceed,
      onPressTermsLink,
      onSelectRow,
      onToggleTerms,
      packageRows,
      termsAccepted,
    ],
  );

  return <PaidServicesPackagesView {...viewProps} />;
}
