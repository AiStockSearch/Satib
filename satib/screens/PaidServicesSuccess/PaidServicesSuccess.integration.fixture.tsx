import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { PaidServicesSuccessView } from './PaidServicesSuccess.screen';
import type { PaidServicesSuccessViewProps } from './PaidServicesSuccess.types';

const L = appRestyleThemeLight.colors;

const noop = () => undefined;

function buildProps(overrides: Partial<PaidServicesSuccessViewProps> = {}): PaidServicesSuccessViewProps {
  return {
    bottomInset: 34,
    screenBg: L.walletTopUpScreenCanvas,
    title: 'Успех',
    successVariant: null,
    headline: 'Оплата прошла успешно',
    detailMessage: 'Услуга будет активирована в течение нескольких минут.',
    orderLabel: 'Номер заказа',
    orderRef: 'CL-2026-00142',
    goProfileLabel: 'В профиль',
    goHomeLabel: 'На главную',
    promotionSinglePrimaryLabel: 'Перейти к объявлению',
    promotionSingleSecondaryLabel: 'Мои объявления',
    promotionPackagePrimaryLabel: 'Разместить объявление',
    promotionPackageSecondaryLabel: 'Вернуться на главную',
    onPressBack: noop,
    onPressGoProfile: noop,
    onPressGoHome: noop,
    onPressPromotionSinglePrimary: noop,
    onPressPromotionSingleSecondary: noop,
    onPressPromotionPackagePrimary: noop,
    onPressPromotionPackageSecondary: noop,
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
        <PaidServicesSuccessView {...buildProps()} />
      </View>
    </WithProviders>
  ),

  LongCopy: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesSuccessView
          {...buildProps({
            headline: 'Очень длинный заголовок успешной оплаты для проверки переноса на несколько строк в Cosmos',
            detailMessage:
              'Детальное сообщение: услуга будет активирована после подтверждения платёжной системы. Обычно это занимает до 15 минут. Вы получите уведомление в приложении.',
            orderRef: 'CL-2026-VERY-LONG-ORDER-REFERENCE-00142-EXTENDED',
          })}
        />
      </View>
    </WithProviders>
  ),

  /** Короткие строки — плотная вёрстка. */
  TightCopy: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesSuccessView
          {...buildProps({
            title: 'OK',
            headline: 'Готово',
            detailMessage: 'Услуга активна.',
            orderLabel: 'Заказ',
            orderRef: '42',
          })}
        />
      </View>
    </WithProviders>
  ),

  /** Длинная подпись к номеру заказа. */
  LongOrderLabel: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesSuccessView
          {...buildProps({
            orderLabel: 'Идентификатор транзакции в системе биллинга (скопируйте для поддержки)',
            orderRef: 'SATIB-BILLING-2026-04-13-TXN-8F3C91',
          })}
        />
      </View>
    </WithProviders>
  ),

  /** Длинные подписи на кнопках — перенос в две строки. */
  LongCtaLabels: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesSuccessView
          {...buildProps({
            goProfileLabel: 'Перейти в личный кабинет и проверить статус объявления',
            goHomeLabel: 'Вернуться на главную ленту объявлений и продолжить поиск',
          })}
        />
      </View>
    </WithProviders>
  ),

  PromotionSingle: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesSuccessView
          {...buildProps({
            successVariant: 'promotion_single',
            headline: 'Продвижение запущено',
          })}
        />
      </View>
    </WithProviders>
  ),

  PromotionPackage: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaidServicesSuccessView
          {...buildProps({
            successVariant: 'promotion_package',
            headline: 'Пакет объявлений оплачен',
          })}
        />
      </View>
    </WithProviders>
  ),
};
