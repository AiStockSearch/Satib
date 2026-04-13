import type { I18n } from '@lingui/core';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo, useRef, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';

import { renderPaymentMethodIcon } from '@/assets/icons/payment';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import type { PaymentMethodItem } from '@/components/Modal/PaymentMethodModal/PaymentMethodModal.types';
import { buildBonusLabel, buildPayLabel, formatSumAmount } from '@/components/Modal/PaymentMethodModal/PaymentMethodModal.utils';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList } from '@/navigation/types';
import type { AppRestyleTheme } from '@/theme';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';

import { PAID_SERVICES_DEFAULT_PACKAGE_ID, PAID_SERVICES_MOCK_PACKAGES } from './domain/paidServicesMockPackages';
import { PAID_SERVICES_DEFAULT_PROMOTION_ID, PAID_SERVICES_MOCK_PROMOTIONS } from './domain/paidServicesMockPromotions';
import type { PaidServicesMainTabId } from './domain/paidServicesTabId';
import { PaidServicesView } from './PaidServices.screen';
import type { PaidServicesSelectableRowVm } from './PaidServices.types';

const MOCK_WALLET_SOM = 120_000;
const MOCK_BONUS_SPEND = 300;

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

function promotionTitle(i18n: I18n, id: string): string {
  switch (id) {
    case 'pro-3':
      return i18n._(t`Продвижение 3 дня`);
    case 'pro-7':
      return i18n._(t`Продвижение 7 дней`);
    case 'pro-14':
      return i18n._(t`Продвижение 14 дней`);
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

function promotionFooterSummary(i18n: I18n, days: number): string {
  switch (days) {
    case 3:
      return i18n._(t`Итого за 3 дня`);
    case 7:
      return i18n._(t`Итого за 7 дней`);
    case 14:
      return i18n._(t`Итого за 14 дней`);
    default:
      return i18n._(t`Итого`);
  }
}

export function PaidServicesScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  const insets = useSafeAreaInsets();

  const [mainTab, setMainTab] = useState<PaidServicesMainTabId>('packages');
  const [selectedPackageId, setSelectedPackageId] = useState<string>(PAID_SERVICES_DEFAULT_PACKAGE_ID);
  const [selectedPromotionId, setSelectedPromotionId] = useState<string>(PAID_SERVICES_DEFAULT_PROMOTION_ID);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [selectedMethodId, setSelectedMethodId] = useState<string>('paynet');
  /** Демо: переключатель бонусов только в UI; сумма к оплате не пересчитывается (нет интеграции). */
  const [bonusEnabled, setBonusEnabled] = useState(true);
  const payInFlightRef = useRef(false);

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
  const selectedPromotion = useMemo(
    () => PAID_SERVICES_MOCK_PROMOTIONS.find((p) => p.id === selectedPromotionId) ?? PAID_SERVICES_MOCK_PROMOTIONS[1],
    [selectedPromotionId],
  );

  const payAmountSom = mainTab === 'packages' ? selectedPackage.totalSom : selectedPromotion.totalSom;

  const perUnitCaptionPackages = i18n._(t`за объявление`);
  const perUnitCaptionPromotion = i18n._(t`за день`);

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

  const promotionRows: PaidServicesSelectableRowVm[] = useMemo(
    () =>
      PAID_SERVICES_MOCK_PROMOTIONS.map((p) => ({
        id: p.id,
        title: promotionTitle(i18n, p.id),
        discountLabel: `−${p.discountPercent}%`,
        totalFormatted: formatSumAmount(i18n, p.totalSom),
        perUnitFormatted: formatSumAmount(i18n, p.perDaySom),
        perUnitCaption: perUnitCaptionPromotion,
        selected: p.id === selectedPromotionId,
      })),
    [i18n, perUnitCaptionPromotion, selectedPromotionId],
  );

  const rows = mainTab === 'packages' ? packageRows : promotionRows;

  const footerSummaryLeft = useMemo(() => {
    if (mainTab === 'packages') {
      return packageFooterSummary(i18n, selectedPackage.adsCount);
    }
    return promotionFooterSummary(i18n, selectedPromotion.durationDays);
  }, [i18n, mainTab, selectedPackage.adsCount, selectedPromotion.durationDays]);

  const footerTotalFormatted = useMemo(() => formatSumAmount(i18n, payAmountSom), [i18n, payAmountSom]);

  const paymentMethods = useMemo<PaymentMethodItem[]>(
    () => [
      {
        id: 'wallet',
        title: i18n._(t`Мой кошелёк`),
        description: formatSumAmount(i18n, MOCK_WALLET_SOM),
        icon: renderPaymentMethodIcon('wallet'),
      },
      {
        id: 'paynet',
        title: i18n._(t`PAYNET`),
        description: undefined,
        icon: renderPaymentMethodIcon('paynet'),
      },
      {
        id: 'click',
        title: i18n._(t`ClickUZ`),
        description: undefined,
        icon: renderPaymentMethodIcon('click'),
      },
      {
        id: 'payme',
        title: i18n._(t`Payme`),
        description: undefined,
        icon: renderPaymentMethodIcon('payme'),
      },
    ],
    [i18n],
  );

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [navigation]);

  const onSelectRow = useCallback(
    (id: string) => {
      if (mainTab === 'packages') {
        setSelectedPackageId(id);
      } else {
        setSelectedPromotionId(id);
      }
    },
    [mainTab],
  );

  const onPressProceed = useCallback(() => {
    if (!termsAccepted) return;
    setPaymentOpen(true);
  }, [termsAccepted]);

  const onClosePayment = useCallback(() => {
    setPaymentOpen(false);
  }, []);

  const onPay = useCallback(async () => {
    if (payInFlightRef.current) return;
    payInFlightRef.current = true;
    try {
      await new Promise((r) => setTimeout(r, 450));
      setPaymentOpen(false);
      navigation.navigate(APP_ROUTER.PaidServicesSuccess);
    } finally {
      payInFlightRef.current = false;
    }
  }, [navigation]);

  const onPressTermsLink = useCallback(() => {
    showBriefHintToast(i18n._(t`Условия пакета появятся после подключения контента.`));
  }, [i18n]);

  const viewProps = useMemo(
    () => ({
      screenBg: colors.settingsScreenCanvas,
      title: i18n._(t`Платные услуги`),
      mainTab,
      packagesTabLabel: i18n._(t`Пакеты объявлений`),
      promotionTabLabel: i18n._(t`Продвижение`),
      onChangeMainTab: setMainTab,
      sectionTitle:
        mainTab === 'packages' ? i18n._(t`Приобрести пакеты объявлений`) : i18n._(t`Приобрести продвижение`),
      rows,
      onSelectRow,
      promoBannerMessage: mainTab === 'packages' ? i18n._(t`Чем больше количество, тем дешевле`) : null,
      termsLinkLabel: i18n._(t`Ознакомиться с условиями пакета объявлений`),
      onPressTermsLink,
      footerSummaryLeft,
      footerTotalFormatted,
      proceedLabel: i18n._(t`Перейти к оплате`),
      proceedDisabled: !termsAccepted,
      onPressProceed,
      termsCheckboxLabel: i18n._(t`Ознакомлен(а) с условиями пакета объявлений`),
      termsAccepted,
      onToggleTerms: () => setTermsAccepted((v) => !v),
      bottomInset: insets.bottom,
      onPressBack,
      paymentSheet: {
        visible: paymentOpen,
        title: i18n._(t`Выберите способ оплаты`),
        closeLabel: i18n._(t`Закрыть`),
        methods: paymentMethods,
        selectedMethodId,
        bonusEnabled,
        bonusLabel: buildBonusLabel(i18n, MOCK_BONUS_SPEND),
        payLabel: buildPayLabel(i18n, payAmountSom),
        onClose: onClosePayment,
        onSelectMethod: setSelectedMethodId,
        onToggleBonus: setBonusEnabled,
        onPay,
      },
    }),
    [
      bonusEnabled,
      colors.settingsScreenCanvas,
      footerSummaryLeft,
      footerTotalFormatted,
      i18n,
      insets.bottom,
      mainTab,
      onClosePayment,
      onPay,
      onPressBack,
      onPressProceed,
      onPressTermsLink,
      onSelectRow,
      payAmountSom,
      paymentMethods,
      paymentOpen,
      rows,
      selectedMethodId,
      termsAccepted,
    ],
  );

  return <PaidServicesView {...viewProps} />;
}
