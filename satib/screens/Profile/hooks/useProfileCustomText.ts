import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

type ProfileLabelsCopy = {
  balance: string;
  bonuses: string;
  packageLeft: string;
  myAdvertisements: string;
  messages: string;
  notifications: string;
  paidServices: string;
  profileSettings: string;
  reviews: string;
  payments: string;
  help: string;
  logout: string;
};

type ProfileLogoutModalCopy = {
  title: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
};

export type ProfileCopy = {
  labels: ProfileLabelsCopy;
  logoutModal: ProfileLogoutModalCopy;
  avatarUpload: {
    unsupportedFiles: string;
    noUrlReturned: string;
    uploadFailed: string;
  };
  units: {
    sum: string;
    bonuses: string;
  };
  placeholders: {
    packageLeft: string;
  };
  guest: {
    signInCta: string;
    signInHint: string;
  };
};

export function useProfileCustomText(): ProfileCopy {
  const { i18n } = useLingui();

  return {
    labels: {
      balance: i18n._(t`Баланс`),
      bonuses: i18n._(t`Бонусы`),
      packageLeft: i18n._(t`В пакете осталось`),
      myAdvertisements: i18n._(t`Мои объявления`),
      messages: i18n._(t`Сообщения`),
      notifications: i18n._(t`Уведомления`),
      paidServices: i18n._(t`Платные услуги`),
      profileSettings: i18n._(t`Настройки профиля`),
      reviews: i18n._(t`Мои отзывы`),
      payments: i18n._(t`Платежи`),
      help: i18n._(t`Помощь`),
      logout: i18n._(t`Выйти из аккаунта`),
    },
    logoutModal: {
      title: i18n._(t`Выйти из аккаунта?`),
      description: i18n._(t`Вы действительно хотите завершить текущую сессию?`),
      primaryLabel: i18n._(t`Выйти`),
      secondaryLabel: i18n._(t`Отмена`),
    },
    avatarUpload: {
      unsupportedFiles: i18n._(t`Некоторые файлы нельзя загрузить — выберите их заново`),
      noUrlReturned: i18n._(t`Аватар загружен, но ссылка не получена. Повторите позже`),
      uploadFailed: i18n._(t`Не удалось загрузить аватар`),
    },
    units: {
      sum: i18n._(t`сум`),
      bonuses: i18n._(t`бонусов`),
    },
    placeholders: {
      packageLeft: i18n._(t`5 объявлений`),
    },
    guest: {
      signInCta: i18n._(t`Войти`),
      signInHint: i18n._(t`Авторизуйтесь, чтобы пользоваться кошельком, объявлениями и сообщениями.`),
    },
  };
}

