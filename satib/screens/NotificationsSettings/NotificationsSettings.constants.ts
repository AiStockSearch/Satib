/* eslint-disable lingui/no-unlocalized-strings */
import type { NotificationToggleItemModel } from '@/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem';

/** Каналы доставки с сервера (`GET/PATCH /notification/settings`). Не совпадать с id локальных категорий. */
export const NOTIFICATION_SERVER_CHANNEL_EMAIL = 'channel-email';
export const NOTIFICATION_SERVER_CHANNEL_SMS = 'channel-sms';
export const NOTIFICATION_SERVER_CHANNEL_PUSH = 'channel-push';

export function isNotificationServerChannelId(id: string): boolean {
  return (
    id === NOTIFICATION_SERVER_CHANNEL_EMAIL ||
    id === NOTIFICATION_SERVER_CHANNEL_SMS ||
    id === NOTIFICATION_SERVER_CHANNEL_PUSH
  );
}

/**
 * ВАЖНО: `id` — это storage key (persisted toggles).
 * Менять существующие `id` нельзя: это приведет к потере сохранённых настроек у пользователей.
 */
export const NOTIFICATIONS_SETTINGS_INITIAL_ITEMS: NotificationToggleItemModel[] = [
  { id: 'saved-searches', title: 'Сохраненные поиски', subtitle: 'Подборки объявлений по вашим сохранённым поискам', enabled: false },
  { id: 'paid-services', title: 'Платные услуги', subtitle: 'Изменения статусов подключённых услуг', enabled: false },
  { id: 'personal-selections', title: 'Персональные подборки', subtitle: 'Подборки интересующих объявлений и категорий', enabled: false },
  { id: 'partner-promotions', title: 'Акции от Satib и наших партнёров', subtitle: 'Скидки и специальные предложения', enabled: false },
  { id: 'seller-discounts', title: 'Скидки от продавцов', subtitle: 'Акции и персональные предложения', enabled: true },
  { id: 'news', title: 'Новости', subtitle: 'Информация о компании и новых функциях Satib', enabled: false },
  { id: 'tips', title: 'Советы от Satib', subtitle: 'Рекомендации по эффективной работе с сайтом', enabled: false },
  { id: 'messages', title: 'Сообщения', subtitle: 'Уведомления о новых сообщениях в мессенджере', enabled: true },
  { id: 'reviews', title: 'Отзывы', subtitle: 'Новые отзывы о вас, предложения оценить других пользователей и решения об обжалованиях', enabled: false },
  { id: 'delivery', title: 'Доставка Satib', subtitle: 'Уведомления о статусах заказов', enabled: true },
];

