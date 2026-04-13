import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import { appRestyleThemeLight } from '@/theme/restyleTheme';

import type { PaidServicesSelectableRowVm } from '@/screens/PaidServices/PaidServices.types';
import { PaidServicesPackagesView } from '@/screens/PaidServicesPackages/PaidServicesPackages.screen';
import type { PaidServicesPackagesViewProps } from '@/screens/PaidServicesPackages/PaidServicesPackages.types';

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

function buildProps(overrides: Partial<PaidServicesPackagesViewProps> = {}): PaidServicesPackagesViewProps {
  return {
    screenBg: L.walletTopUpScreenCanvas,
    title: 'Платные услуги',
    sectionTitle: 'Выберите пакет',
    rows: packageRows,
    onSelectRow: noop,
    promoBannerMessage: null,
    termsLinkLabel: 'Условия использования',
    onPressTermsLink: noop,
    footerSummaryLeft: 'Итого',
    footerTotalFormatted: '9 000 сум',
    proceedLabel: 'Перейти к продвижению',
    proceedDisabled: true,
    onPressProceed: noop,
    termsCheckboxLabel: 'Я принимаю условия',
    termsAccepted: false,
    onToggleTerms: noop,
    bottomInset: 34,
    onPressBack: noop,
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
        <PaidServicesPackagesView {...buildProps()} />
      </View>
    </WithProviders>
  ),

  TermsReady: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesPackagesView
          {...buildProps({
            termsAccepted: true,
            proceedDisabled: false,
          })}
        />
      </View>
    </WithProviders>
  ),

  /** Вкладка «Пакеты» + промо-баннер. */
  PromoBannerPackages: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesPackagesView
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
        <PaidServicesPackagesView
          {...buildProps({
            sectionTitle: 'Доступный пакет',
            rows: singlePackageRow,
            footerTotalFormatted: '1 000 сум',
          })}
        />
      </View>
    </WithProviders>
  ),

  /** Промо + принятые условия (CTA активен). */
  TermsReadyWithPromo: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesPackagesView
          {...buildProps({
            termsAccepted: true,
            proceedDisabled: false,
            promoBannerMessage: 'Акция: скидка на пакеты до конца недели.',
          })}
        />
      </View>
    </WithProviders>
  ),
};
