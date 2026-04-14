import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { PromotionServiceMetaByKey, ServiceAppliedCalcField } from './PaidServicesPromotion.config';

const APPLIED_SERVICES_FIELDS = [
  'reels',
  'priceHighlight',
  'colorHighlight',
  'urgent',
  'autoRenew',
] as const;

type PaidServicesPromotionCustomText = {
  numberRowLabelByField: Record<'adsCount' | 'boostsCount', string>;
  numberRowFallbackLabel: string;
  serviceLabelByField: Record<ServiceAppliedCalcField, string>;
  serviceFallbackLabel: string;
  dayWordForms: {
    one: string;
    few: string;
    many: string;
    other: string;
  };
  serviceMetaByKey: PromotionServiceMetaByKey;
  previewStrings: {
    previewSectionTitle: string;
    urgentBadgeLabel: string;
    growthFooterMessage: string;
    previewModeDesktopA11y: string;
    previewModeMobileA11y: string;
    previewModeReelsA11y: string;
  };
  topTierHintMessage: string;
  topDaysSelectLabel: string;
  topDayCostCaptionLabel: string;
  currencySomLabel: string;
  screenStrings: {
    title: string;
    step1Subtitle: string;
    servicesTitle: string;
    appliedServicesTitle: string;
    topDaysLabel: string;
    topDaysModalTitle: string;
    topDaysModalCloseLabel: string;
    appliedPerDayLabel: string;
    appliedTotalLabel: string;
    nextLabel: string;
  };
};

export function usePaidServicesPromotionCustomText(): PaidServicesPromotionCustomText {
  const { i18n } = useLingui();

  return React.useMemo(
    () => {
      const serviceMetaByKey: PromotionServiceMetaByKey = {
        top: {
          title: i18n._(t`Поднятие в топ`),
          priceLabel: i18n._(t`от 12 000 сум`),
          description: i18n._(t`Объявление чаще показывается вверху ленты — больше просмотров и откликов`),
        },
        priceHighlight: {
          title: i18n._(t`Выделить цену`),
          priceLabel: i18n._(t`3 000 сум`),
          description: i18n._(t`Цена заметнее среди похожих предложений — проще сравнить и выбрать`),
        },
        colorHighlight: {
          title: i18n._(t`Цветное выделение`),
          priceLabel: i18n._(t`5 000 сум`),
          description: i18n._(t`Карточка выделяется цветом в поиске и на главной — ловит взгляд`),
        },
        urgent: {
          title: i18n._(t`Срочное объявление`),
          priceLabel: i18n._(t`8 000 сум`),
          description: i18n._(t`Значок «Срочно» и приоритет в выдаче — быстрее находят покупатели`),
        },
        reels: {
          title: i18n._(t`Показы в Reels`),
          priceLabel: i18n._(t`7 000 сум`),
          description: i18n._(t`Дополнительные показы в формате коротких видео — охват новой аудитории`),
          badgeLabel: i18n._(t`Новинка`),
        },
        autoRenew: {
          title: i18n._(t`Автопродление`),
          priceLabel: i18n._(t`2 000 сум`),
          description: i18n._(t`Продление без ручного действия — объявление не «потеряется» внезапно`),
        },
      };

      const serviceLabelByField = APPLIED_SERVICES_FIELDS.reduce<Record<ServiceAppliedCalcField, string>>(
        (acc, key) => {
          acc[key] = serviceMetaByKey[key].title;
          return acc;
        },
        {} as Record<ServiceAppliedCalcField, string>,
      );

      return {
        numberRowLabelByField: {
          adsCount: i18n._(t`Количество объявлений`),
          boostsCount: i18n._(t`Количество поднятий`),
        },
        numberRowFallbackLabel: i18n._(t`Количество дней в топе`),
        serviceLabelByField,
        serviceFallbackLabel: serviceMetaByKey.autoRenew.title,
        dayWordForms: {
          one: i18n._(t`день`),
          few: i18n._(t`дня`),
          many: i18n._(t`дней`),
          other: i18n._(t`дня`),
        },
        serviceMetaByKey,
        previewStrings: {
          previewSectionTitle: i18n._(t`Как выглядит ваше объявление`),
          urgentBadgeLabel: i18n._(t`Срочное`),
          growthFooterMessage: i18n._(t`Прирост просмотров ~7–21 раз`),
          previewModeDesktopA11y: i18n._(t`Вид на компьютере`),
          previewModeMobileA11y: i18n._(t`Вид на телефоне`),
          previewModeReelsA11y: i18n._(t`Вид в Reels`),
        },
        topTierHintMessage: i18n._(t`Чем больше дней, тем выгоднее`),
        topDaysSelectLabel: i18n._(t`Выбрать`),
        topDayCostCaptionLabel: i18n._(t`Стоимость 1-го дня`),
        currencySomLabel: i18n._(t`сум`),
        screenStrings: {
          title: i18n._(t`Продвижение`),
          step1Subtitle: i18n._(t`Шаг 1: Выберите вид продвижения`),
          servicesTitle: i18n._(t`Услуги продвижения`),
          appliedServicesTitle: i18n._(t`Применяемые услуги`),
          topDaysLabel: i18n._(t`Количество дней`),
          topDaysModalTitle: i18n._(t`Выберите количество дней в топе`),
          topDaysModalCloseLabel: i18n._(t`Закрыть`),
          appliedPerDayLabel: i18n._(t`Сумма продвижения за 1 день`),
          appliedTotalLabel: i18n._(t`Итого`),
          nextLabel: i18n._(t`Далее`),
        },
      };
    },
    [i18n, i18n.locale],
  );
}
