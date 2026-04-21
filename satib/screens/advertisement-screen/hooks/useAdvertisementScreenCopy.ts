import { useMemo } from 'react';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type {
  AdvertisementListItemActionsCopy,
  AdvertisementMyAdsEmptyStateCopy,
  AdvertisementScreenModalsChromeCopy,
} from '@/types/advertisementScreen.types';

export type AdvertisementScreenCopy = {
  headerTitle: string;
  listFooterTotalPrefix: string;
  adListSearchPlaceholder: string;
  listItemActionsCopy: AdvertisementListItemActionsCopy;
  myAdsEmptyStateCopy: AdvertisementMyAdsEmptyStateCopy;
  modalsChromeCopy: AdvertisementScreenModalsChromeCopy;
};

/**
 * Локализованные строки экрана «Мои объявления» (карточки, empty/error, хром модалок).
 * Единая точка для Lingui на этом экране — View остаётся без пользовательских литералов.
 */
export function useAdvertisementScreenCopy(): AdvertisementScreenCopy {
  const { i18n } = useLingui();

  return useMemo(
    () => ({
      headerTitle: i18n._(t`Мои объявления`),
      listFooterTotalPrefix: i18n._(t`Всего объявлений:`),
      adListSearchPlaceholder: i18n._(t`Название или город`),
      listItemActionsCopy: {
        advertiseActive: i18n._(t`Рекламировать`),
        advertiseAdvertised: i18n._(t`Продлить рекламу`),
        editModeration: i18n._(t`Редактировать`),
        republish: i18n._(t`Опубликовать повторно`),
        deleteListing: i18n._(t`Удалить объявление`),
      },
      myAdsEmptyStateCopy: {
        loadingTitle: i18n._(t`Загрузка…`),
        loadingSubtitle: i18n._(t`Получаем ваши объявления`),
        errorTitle: i18n._(t`Не удалось загрузить`),
        retryLabel: i18n._(t`Повторить`),
        emptyTitle: i18n._(t`Пока нет объявлений`),
        emptySubtitle: i18n._(t`Создайте объявление и оно появится здесь`),
      },
      modalsChromeCopy: {
        activePromotionsTitle: i18n._(t`Активные продвижения`),
        activePromotionsCloseLabel: i18n._(t`Закрыть`),
        deactivateTitle: i18n._(t`Деактивировать объявление?`),
        deactivateDescription: i18n._(t`Оно перестанет отображаться в поиске и ленте`),
        deactivatePrimary: i18n._(t`Деактивировать`),
        deactivateSecondary: i18n._(t`Отмена`),
        autoRenewSuccessDefaultTitle: i18n._(t`Автопродление включено`),
        autoRenewSuccessDefaultDescription: i18n._(t`Объявление будет продлеваться автоматически`),
        autoRenewSuccessButton: i18n._(t`Понятно`),
        autoRenewFailTitle: i18n._(t`Не удалось включить автопродление`),
        autoRenewFailDescription: i18n._(
          t`Недостаточно средств на кошельке. Пополните баланс и попробуйте снова.`,
        ),
        autoRenewFailRetry: i18n._(t`Повторить`),
        autoRenewFailCancel: i18n._(t`Отмена`),
        inDevelopmentPrimary: i18n._(t`Понятно`),
        inDevelopmentSecondary: i18n._(t`Закрыть`),
      },
    }),
    [i18n, i18n.locale],
  );
}
