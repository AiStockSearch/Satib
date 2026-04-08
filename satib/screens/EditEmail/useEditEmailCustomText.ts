import { t } from '@lingui/macro';
import type { I18n } from '@lingui/core';

export type EditEmailCopy = {
  title: string;
  emailLabel: string;
  emailPlaceholderEmpty: string;
  invalidEmailError: string;
  saveLabel: string;

  savingTitle: string;
  saveErrorTitle: string;
  saveErrorDescription: string;
  retryLabel: string;
  confirmTitle: string;
  confirmPrefix: string;
  confirmSuffix: string;
  doneLabel: string;
};

export function useEditEmailCustomText(args: { i18n: I18n }): { copy: EditEmailCopy } {
  const { i18n } = args;

  return {
    copy: {
      title: i18n._(t`Изменить email-адрес`),
      emailLabel: i18n._(t`Email-адрес`),
      emailPlaceholderEmpty: i18n._(t`Введите email`),
      invalidEmailError: i18n._(t`Введите корректный email`),
      saveLabel: i18n._(t`Сохранить`),

      savingTitle: i18n._(t`Сохранение...`),
      saveErrorTitle: i18n._(t`Не удалось сохранить`),
      saveErrorDescription: i18n._(t`Проверьте интернет-соединение и попробуйте ещё раз`),
      retryLabel: i18n._(t`Повторить`),
      confirmTitle: i18n._(t`Подтвердите свою почту!`),
      confirmPrefix: i18n._(t`На ваш электронный адрес `),
      confirmSuffix: i18n._(
        t` отправлена инструкция для подтверждения почты. Перейдите по указанной ссылке`,
      ),
      doneLabel: i18n._(t`Готово`),
    },
  };
}

