import { t } from '@lingui/macro';
import type { I18n } from '@lingui/core';

export type EditContactsCopy = {
  title: string;
  requiredOneOf: string;

  nameLabel: string;
  namePlaceholder: string;

  locationLabel: string;
  locationPlaceholder: string;

  phoneLabel: string;
  saveLabel: string;

  modals: {
    savingTitle: string;
    savedTitle: string;
    savedDescription: string;
    doneLabel: string;
    saveErrorTitle: string;
    saveErrorDescription: string;
    retryLabel: string;
    locationTitle: string;
    locationSearchPlaceholder: string;
  };
};

export function useEditContactsCustomText(i18n: I18n): EditContactsCopy {
  return {
    title: i18n._(t`Контактные данные`),
    requiredOneOf: i18n._(t`Заполните имя или местоположение`),

    nameLabel: i18n._(t`Имя`),
    namePlaceholder: i18n._(t`Введите имя`),

    locationLabel: i18n._(t`Ваше местоположение`),
    locationPlaceholder: i18n._(t`Выберите местоположение`),

    phoneLabel: i18n._(t`Ваш контактный номер`),
    saveLabel: i18n._(t`Сохранить`),

    modals: {
      savingTitle: i18n._(t`Сохранение...`),
      savedTitle: i18n._(t`Контактные данные обновлены`),
      savedDescription: i18n._(t`Изменения сохранены и применены к вашему профилю`),
      doneLabel: i18n._(t`Готово`),
      saveErrorTitle: i18n._(t`Не удалось сохранить`),
      saveErrorDescription: i18n._(t`Проверьте интернет-соединение и попробуйте ещё раз`),
      retryLabel: i18n._(t`Повторить`),
      locationTitle: i18n._(t`Местоположение`),
      locationSearchPlaceholder: i18n._(t`Выберите или введите адрес в поиск`),
    },
  };
}

