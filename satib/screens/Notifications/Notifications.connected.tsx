import React, { memo, useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { StatusModal } from '@/components/Modal/StatusModal';
import { useColorScheme } from '@/components/useColorScheme';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import { NotificationsView } from './Notifications.screen';
import type { NotificationsSectionModel, NotificationsViewProps } from './Notifications.types';

const sections: NotificationsSectionModel[] = [
  {
    id: 'today',
    title: 'Сегодня',
    data: [
      {
        id: 'saved-item',
        title: 'Вашу вещь сохранили',
        message: 'Рекламируйте "Сдается в аренду новая 2-х комнатная ...", чтобы быстрее продать',
        time: '9 мин назад',
        iconName: { ios: 'heart.fill', android: 'favorite', web: 'favorite' } as const,
        iconColor: '#DA354D',
        iconBackground: '#EAECEF',
        avatarUri: 'https://www.figma.com/api/mcp/asset/54100477-3b08-4c79-bbdc-df3ec906405d',
        iconBadgeName: { ios: 'heart.fill', android: 'favorite', web: 'favorite' } as const,
        iconBadgeBackground: '#DA354D',
        iconBadgeColor: '#FFFFFF',
        unread: true,
      },
      {
        id: 'expiration-soon',
        title: 'Срок размещения истекает',
        message: 'Ваше объявление скоро станет скрытым. Продлите размещение',
        time: '2 ч назад',
        iconName: { ios: 'clock.fill', android: 'schedule', web: 'schedule' } as const,
        iconColor: '#3E88F5',
        iconBackground: 'rgba(62,136,245,0.12)',
        unread: true,
      },
    ],
  },
  {
    id: 'yesterday',
    title: 'Вчера',
    data: [
      {
        id: 'promoted',
        title: 'Объявление продвигается',
        message: 'Товар снова в топе - больше просмотров, больше шансов на продажу!',
        time: '10.11.25',
        iconName: { ios: 'bolt.fill', android: 'bolt', web: 'bolt' } as const,
        iconColor: '#FF7B0D',
        iconBackground: 'rgba(255,123,13,0.10)',
      },
      {
        id: 'activated',
        title: 'Мы активировали ваши объявления',
        message: 'Ваш товар теперь виден покупателям! Начинайте получать отклики',
        time: '10.11.25',
        iconName: { ios: 'bag.fill', android: 'shopping_bag', web: 'shopping_bag' } as const,
        iconColor: '#4CAF50',
        iconBackground: 'rgba(76,175,80,0.10)',
      },
      {
        id: 'rejected',
        title: 'Объявление отклонено',
        message: 'Ваше объявление не прошло проверку. Исправьте ошибки',
        time: '10.11.25',
        iconName: { ios: 'exclamationmark.triangle.fill', android: 'warning', web: 'warning' } as const,
        iconColor: '#DA354D',
        iconBackground: 'rgba(218,53,77,0.10)',
      },
      {
        id: 'moderation',
        title: 'Объявление на модерации',
        message: 'Мы проверяем ваше объявление. Обычно это занимает несколько минут',
        time: '10.11.25',
        iconName: { ios: 'hourglass', android: 'hourglass_empty', web: 'hourglass_empty' } as const,
        iconColor: '#3E88F5',
        iconBackground: 'rgba(62,136,245,0.10)',
      },
      {
        id: 'review',
        title: 'Новый отзыв',
        message: 'Вам оставили отзыв! Посмотрите, что думают о вас покупатели',
        time: '10.11.25',
        iconName: { ios: 'message.fill', android: 'chat', web: 'chat' } as const,
        iconColor: '#4CAF50',
        iconBackground: 'rgba(76,175,80,0.10)',
      },
      {
        id: 'confirm-email',
        title: 'Подтвердите e-mail',
        message: 'Для полноценного использования аккаунта подтвердите свой e-mail',
        time: '10.11.25',
        iconName: { ios: 'envelope.fill', android: 'mail', web: 'mail' } as const,
        iconColor: '#FFAD33',
        iconBackground: 'rgba(255,173,51,0.10)',
      },
    ],
  },
];

export const NotificationsScreen = memo(function NotificationsScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { visible, show, hide } = useModalVisible();

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';

  const headerTitle = i18n._(t`Уведомления`);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate(APP_ROUTER.Home as never);
  }, [navigation]);

  const onPressNotification = useCallback((id: string) => {
    if (id === 'activated') {
      show();
    }
  }, [show]);

  const viewProps = useMemo<NotificationsViewProps>(
    () => ({
      screenBg,
      headerTitle,
      sections,
      onPressBack,
      bottomInset: insets.bottom,
      onPressNotification,
    }),
    [screenBg, headerTitle, onPressBack, insets.bottom, onPressNotification]
  );

  return (
    <>
      <NotificationsView {...viewProps} />
      <StatusModal
        visible={visible}
        title={i18n._(t`Уведомления включены`)}
        description={i18n._(t`Мы сообщим вам о новых возможностях продвижения ваших объявлений`)}
        buttonLabel={i18n._(t`Понятно`)}
        onClose={hide}
        testIDPrefix='notifications-enabled-modal'
      />
    </>
  );
});

