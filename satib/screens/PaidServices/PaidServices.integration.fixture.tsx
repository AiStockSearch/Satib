import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { renderPaymentMethodIcon } from '@/assets/icons/payment';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { PaidServicesView } from './PaidServices.screen';
import type { PaidServicesSelectableRowVm, PaidServicesViewProps } from './PaidServices.types';

const L = appRestyleThemeLight.colors;

const noop = () => undefined;

const packageRows: PaidServicesSelectableRowVm[] = [
  {
    id: 'p1',
    title: 'Пакет «Старт»',
    discountLabel: '−10%',
    totalFormatted: '9 000 сум',
    perUnitFormatted: '900 сум',
    perUnitCaption: 'за 1 день',
    selected: true,
  },
  {
    id: 'p2',
    title: 'Пакет «Стандарт»',
    discountLabel: '−15%',
    totalFormatted: '17 000 сум',
    perUnitFormatted: '850 сум',
    perUnitCaption: 'за 1 день',
    selected: false,
  },
  {
    id: 'p3',
    title: 'Пакет «Максимум» с очень длинным названием для переноса строки',
    discountLabel: '−20%',
    totalFormatted: '24 000 сум',
    perUnitFormatted: '800 сум',
    perUnitCaption: 'за 1 день',
    selected: false,
  },
];

const singlePackageRow: PaidServicesSelectableRowVm[] = [
  {
    id: 'only',
    title: 'Пакет «Мини»',
    discountLabel: '',
    totalFormatted: '1 000 сум',
    perUnitFormatted: '1 000 сум',
    perUnitCaption: 'за 1 день',
    selected: true,
  },
];

const promotionRows: PaidServicesSelectableRowVm[] = [
  {
    id: 'pr1',
    title: 'Выделение цветом',
    discountLabel: '−5%',
    totalFormatted: '3 000 сум',
    perUnitFormatted: '3 000 сум',
    perUnitCaption: 'разово',
    selected: true,
  },
  {
    id: 'pr2',
    title: 'Поднятие в топ',
    discountLabel: '',
    totalFormatted: '5 000 сум',
    perUnitFormatted: '5 000 сум',
    perUnitCaption: 'разово',
    selected: false,
  },
];

function buildPaymentSheet(visible: boolean, bonusEnabled = false): PaidServicesViewProps['paymentSheet'] {
  return {
    visible,
    title: 'Способ оплаты',
    closeLabel: 'Закрыть',
    methods: [
      { id: 'payme', title: 'Payme', subtitle: 'Карта / кошелёк', icon: renderPaymentMethodIcon('payme') },
      { id: 'wallet', title: 'Кошелёк', icon: renderPaymentMethodIcon('wallet') },
    ],
    selectedMethodId: 'payme',
    bonusEnabled,
    bonusLabel: 'Использовать бонусы',
    payLabel: 'Оплатить',
    onClose: noop,
    onSelectMethod: noop,
    onToggleBonus: noop,
    onPay: noop,
  };
}

function buildProps(overrides: Partial<PaidServicesViewProps> = {}): PaidServicesViewProps {
  return {
    screenBg: L.walletTopUpScreenCanvas,
    title: 'Платные услуги',
    mainTab: 'packages',
    packagesTabLabel: 'Пакеты',
    promotionTabLabel: 'Продвижение',
    onChangeMainTab: noop,
    sectionTitle: 'Выберите пакет',
    rows: packageRows,
    onSelectRow: noop,
    promoBannerMessage: null,
    termsLinkLabel: 'Условия использования',
    onPressTermsLink: noop,
    footerSummaryLeft: 'Итого',
    footerTotalFormatted: '9 000 сум',
    proceedLabel: 'Продолжить',
    proceedDisabled: true,
    onPressProceed: noop,
    termsCheckboxLabel: 'Я принимаю условия',
    termsAccepted: false,
    onToggleTerms: noop,
    bottomInset: 34,
    onPressBack: noop,
    paymentSheet: buildPaymentSheet(false),
    ...overrides,
  };
}

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>
        <AppRestyleProvider forcedScheme='light'>{children}</AppRestyleProvider>
      </LinguiProvider>
    </SafeAreaProvider>
  );
}

export default {
  Default: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesView {...buildProps()} />
      </View>
    </WithProviders>
  ),

  PromotionTab: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesView
          {...buildProps({
            mainTab: 'promotion',
            sectionTitle: 'Выберите услугу',
            rows: promotionRows,
            footerTotalFormatted: '3 000 сум',
            promoBannerMessage: 'Акция: скидка на продвижение до конца недели.',
          })}
        />
      </View>
    </WithProviders>
  ),

  TermsReady: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesView
          {...buildProps({
            termsAccepted: true,
            proceedDisabled: false,
          })}
        />
      </View>
    </WithProviders>
  ),

  PaymentSheetOpen: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesView
          {...buildProps({
            termsAccepted: true,
            proceedDisabled: false,
            paymentSheet: buildPaymentSheet(true),
          })}
        />
      </View>
    </WithProviders>
  ),

  /** Вкладка «Пакеты» + промо-баннер (сообщение только на пакетах). */
  PromoBannerPackages: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesView
          {...buildProps({
            promoBannerMessage: 'Скидка 10% на все пакеты при первой покупке в приложении.',
          })}
        />
      </View>
    </WithProviders>
  ),

  /** Один пакет в списке — проверка высоты и футера. */
  SinglePackageRow: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesView
          {...buildProps({
            sectionTitle: 'Доступный пакет',
            rows: singlePackageRow,
            footerTotalFormatted: '1 000 сум',
          })}
        />
      </View>
    </WithProviders>
  ),

  /** Лист оплаты: бонусы включены (UI-состояние переключателя). */
  PaymentSheetBonusOn: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesView
          {...buildProps({
            termsAccepted: true,
            proceedDisabled: false,
            paymentSheet: buildPaymentSheet(true, true),
          })}
        />
      </View>
    </WithProviders>
  ),
};
