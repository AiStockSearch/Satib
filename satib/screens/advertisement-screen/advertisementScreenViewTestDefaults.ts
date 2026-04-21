import type {
  AdvertisementListItemActionsCopy,
  AdvertisementMyAdsEmptyStateCopy,
  AdvertisementScreenModalsChromeCopy,
} from '@/types/advertisementScreen.types';

/** RU строки, совпадающие с каталогом Lingui для экрана «Мои объявления» (тесты / фикстуры). */
export const ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU: AdvertisementListItemActionsCopy = {
  advertiseActive: 'Рекламировать',
  advertiseAdvertised: 'Продлить рекламу',
  editModeration: 'Редактировать',
  republish: 'Опубликовать повторно',
  deleteListing: 'Удалить объявление',
};

export const ADVERTISEMENT_MY_ADS_EMPTY_STATE_COPY_RU: AdvertisementMyAdsEmptyStateCopy = {
  loadingTitle: 'Загрузка…',
  loadingSubtitle: 'Получаем ваши объявления',
  errorTitle: 'Не удалось загрузить',
  retryLabel: 'Повторить',
  emptyTitle: 'Пока нет объявлений',
  emptySubtitle: 'Создайте объявление и оно появится здесь',
};

export const ADVERTISEMENT_MODALS_CHROME_COPY_RU: AdvertisementScreenModalsChromeCopy = {
  activePromotionsTitle: 'Активные продвижения',
  activePromotionsCloseLabel: 'Закрыть',
  deactivateTitle: 'Деактивировать объявление?',
  deactivateDescription: 'Оно перестанет отображаться в поиске и ленте',
  deactivatePrimary: 'Деактивировать',
  deactivateSecondary: 'Отмена',
  autoRenewSuccessDefaultTitle: 'Автопродление включено',
  autoRenewSuccessDefaultDescription: 'Объявление будет продлеваться автоматически',
  autoRenewSuccessButton: 'Понятно',
  autoRenewFailTitle: 'Не удалось включить автопродление',
  autoRenewFailDescription: 'Недостаточно средств на кошельке. Пополните баланс и попробуйте снова.',
  autoRenewFailRetry: 'Повторить',
  autoRenewFailCancel: 'Отмена',
  inDevelopmentPrimary: 'Понятно',
  inDevelopmentSecondary: 'Закрыть',
};
