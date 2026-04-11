import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

export type AboutCopy = {
  headerTitle: string;

  aboutDetailsTitle: string;

  aboutPill: string;
  aboutTitle: string;
  aboutDescription: string;
  aboutCtaLabel: string;

  valuesTitle: string;
  valuesSubtitle: string;
  valuesItemTitleSimplicity: string;
  valuesItemDescriptionSimplicity: string;
  valuesItemTitleSafety: string;
  valuesItemDescriptionSafety: string;
  valuesItemTitleTrust: string;
  valuesItemDescriptionTrust: string;

  featuresTitle: string;
  featuresItemTitleUi: string;
  featuresItemDescriptionUi: string;
  featuresItemTitleAssortment: string;
  featuresItemDescriptionAssortment: string;
  featuresItemTitleSupport: string;
  featuresItemDescriptionSupport: string;

  downloadTitle: string;
  downloadSubtitle: string;
  downloadAppStoreLabel: string;
  downloadGooglePlayLabel: string;

  contactsTitle: string;
  contactsSubtitle: string;
  contactsCtaLabel: string;
  contactsPhoneLabel: string;
  contactsPhoneValue: string;
  contactsWorkTimeLabel: string;
  contactsWorkTimeValue: string;
  contactsEmailLabel: string;
  contactsEmailValue: string;
  contactsAddressLabel: string;
  contactsAddressValue: string;

  mapCaption: string;

  footerLegalText: string;
  footerTelegramLabel: string;
  footerInstagramLabel: string;
};

export function useAboutCustomText(): AboutCopy {
  const { i18n } = useLingui();

  return React.useMemo(
    () => ({
      headerTitle: i18n._(t`Главная`),

      aboutDetailsTitle: i18n._(t`Из Home`),

      aboutPill: i18n._(t`О компании`),
      aboutTitle: i18n._(t`Ваша надежная платформа\nдля размещения и поиска\nобъявлений!`),
      aboutDescription: i18n._(
        t`Мы стремимся сделать процесс покупки и продажи удобным, безопасным и приятным для каждого пользователя. Satib — это место, где вы можете найти все, что вам нужно, и предложить свои товары и услуги другим`
      ),
      aboutCtaLabel: i18n._(t`К покупкам`),

      valuesTitle: i18n._(t`Наши ценности`),
      valuesSubtitle: i18n._(
        t`Мы стремимся создать пространство, где каждый может легко и безопасно найти нужное предложение или предложить свой товар`
      ),
      valuesItemTitleSimplicity: i18n._(t`Простота и удобство`),
      valuesItemDescriptionSimplicity: i18n._(
        t`Мы делаем всё возможное, чтобы процесс размещения и поиска объявлений был простым и интуитивно понятным`
      ),
      valuesItemTitleSafety: i18n._(t`Безопасность`),
      valuesItemDescriptionSafety: i18n._(
        t`Мы обеспечиваем высокий уровень защиты личных данных и предлагаем инструменты для безопасных сделок`
      ),
      valuesItemTitleTrust: i18n._(t`Доверие и честность`),
      valuesItemDescriptionTrust: i18n._(
        t`Мы ценим честность и прозрачность, и стремимся создать доверительное сообщество`
      ),

      featuresTitle: i18n._(t`Все, что нужно для удобной и эффективной работы`),
      featuresItemTitleUi: i18n._(t`Интуитивный интерфейс`),
      featuresItemDescriptionUi: i18n._(t`Удобный дизайн сайта позволяет быстро находить и размещать объявления`),
      featuresItemTitleAssortment: i18n._(t`Широкий ассортимент`),
      featuresItemDescriptionAssortment: i18n._(
        t`На нашей платформе представлено множество категорий, от автомобилей и недвижимости до бытовой техники и услуг`
      ),
      featuresItemTitleSupport: i18n._(t`Профессиональная поддержка`),
      featuresItemDescriptionSupport: i18n._(
        t`Наша команда поддержки всегда готова помочь в случае возникновения вопросов или проблем`
      ),

      downloadTitle: i18n._(t`Скачивайте приложение!`),
      downloadSubtitle: i18n._(t`Находите лучшие предложения и размещайте свои объявления без лишних хлопот`),
      downloadAppStoreLabel: i18n._(t`App Store`),
      downloadGooglePlayLabel: i18n._(t`Google Play`),

      contactsTitle: i18n._(t`Контакты`),
      contactsSubtitle: i18n._(t`Если у вас есть вопросы или предложения, пожалуйста, свяжитесь с нами`),
      contactsCtaLabel: i18n._(t`Написать нам`),
      contactsPhoneLabel: i18n._(t`Мобильный телефон`),
      contactsPhoneValue: i18n._(t`+998-71-120-55-00`),
      contactsWorkTimeLabel: i18n._(t`Время работы`),
      contactsWorkTimeValue: i18n._(t`Пн–Пт с 9:30 до 18:00`),
      contactsEmailLabel: i18n._(t`Электронный адрес`),
      contactsEmailValue: i18n._(t`uk33@list.ru`),
      contactsAddressLabel: i18n._(t`Юридический адрес`),
      contactsAddressValue: i18n._(t`105082, г. Ташкент,\nСпартаковская площадь, 16/15 стр. 6`),

      mapCaption: i18n._(t`Москва • Россия`),

      footerLegalText: i18n._(
        t`Satib — онлайн-платформа объявлений.\n© Satib, 2026. Все права защищены.\n\nИспользуя сервис Satib, вы принимаете условия Пользовательского соглашения и Политики конфиденциальности. Размещая объявления и оплачивая услуги на платформе Satib, пользователь принимает условия публичной оферты.\n\nSatib использует рекомендательные технологии для улучшения качества сервиса`
      ),
      footerTelegramLabel: i18n._(t`Telegram`),
      footerInstagramLabel: i18n._(t`Instagram`),
    }),
    [i18n, i18n.locale]
  );
}

