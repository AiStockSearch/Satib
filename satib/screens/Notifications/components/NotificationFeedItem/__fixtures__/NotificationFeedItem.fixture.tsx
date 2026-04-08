/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { Alert } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { NotificationFeedItem } from '../NotificationFeedItem';

const L = appRestyleThemeLight.colors;

function WithProviders({ children }: React.PropsWithChildren) {
  return <SafeAreaProvider>{children}</SafeAreaProvider>;
}

export default {
  Unread: () => (
    <WithProviders>
      <NotificationFeedItem
        item={{
          id: 'unread',
          title: 'Новый комментарий',
          message: 'Пользователь оставил комментарий к вашему объявлению.',
          time: '12:07',
          iconName: 'message',
          iconColor: L.notificationTitle,
          iconBackground: L.notificationFeedTrayNeutral,
          unread: true,
        }}
        onPress={(item) => Alert.alert('NotificationFeedItem fixture', `Open: ${item.id}`)}
      />
    </WithProviders>
  ),
  Read: () => (
    <WithProviders>
      <NotificationFeedItem
        item={{
          id: 'read',
          title: 'Оплата успешна',
          message: 'Платёж прошёл, доступ активирован.',
          time: '09:14',
          iconName: 'checkmark.circle',
          iconColor: L.notificationFeedSuccessIcon,
          iconBackground: L.notificationFeedSuccessWash,
          unread: false,
        }}
        onPress={(item) => Alert.alert('NotificationFeedItem fixture', `Open: ${item.id}`)}
      />
    </WithProviders>
  ),
  WithBadge: () => (
    <WithProviders>
      <NotificationFeedItem
        item={{
          id: 'badge',
          title: 'Системное уведомление',
          message: 'Проверьте настройки безопасности в профиле.',
          time: '2 дня назад',
          iconName: 'bell',
          iconColor: L.notificationFeedCautionIcon,
          iconBackground: L.notificationFeedCautionWash,
          unread: true,
          iconBadgeName: 'exclamationmark.triangle',
          iconBadgeBackground: L.notificationTitle,
          iconBadgeColor: L.figmaTextInverse,
        }}
        onPress={(item) => Alert.alert('NotificationFeedItem fixture', `Open: ${item.id}`)}
      />
    </WithProviders>
  ),
  WithAvatar: () => (
    <WithProviders>
      <NotificationFeedItem
        item={{
          id: 'avatar',
          title: 'Новое сообщение',
          message: 'Вам написали в чате.',
          time: 'сейчас',
          iconName: 'message',
          iconColor: L.notificationTitle,
          iconBackground: L.notificationFeedTrayNeutral,
          avatarUri: 'https://picsum.photos/96',
          unread: true,
        }}
        onPress={(item) => Alert.alert('NotificationFeedItem fixture', `Open: ${item.id}`)}
      />
    </WithProviders>
  ),
  LongText: () => (
    <WithProviders>
      <NotificationFeedItem
        item={{
          id: 'long',
          title: 'Очень длинный заголовок уведомления, чтобы проверить обрезку в одну строку',
          message:
            'Очень длинный текст сообщения, чтобы проверить numberOfLines=2 и перенос. Тут ещё немного текста, чтобы точно ушло на вторую строку.',
          time: '12 ч назад',
          iconName: 'info.circle',
          iconColor: L.notificationFeedInfoIcon,
          iconBackground: L.notificationFeedInfoWash,
          unread: false,
        }}
        onPress={(item) => Alert.alert('NotificationFeedItem fixture', `Open: ${item.id}`)}
      />
    </WithProviders>
  ),
  DisabledNoPress: () => (
    <WithProviders>
      <NotificationFeedItem
        item={{
          id: 'disabled',
          title: 'Без onPress (disabled)',
          message: 'Так выглядит карточка, когда обработчик не передан.',
          time: 'вчера',
          iconName: 'bell',
          iconColor: L.notificationTitle,
          iconBackground: L.notificationFeedTrayNeutral,
          unread: true,
        }}
      />
    </WithProviders>
  ),
};

