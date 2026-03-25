import React, { memo, useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@shopify/restyle';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { StatusModal } from '@/components/Modal/StatusModal';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppRestyleTheme } from '@/theme';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import { NotificationsView } from './Notifications.screen';
import type { NotificationsSectionModel, NotificationsViewProps } from './Notifications.types';

function buildNotificationSections(colors: AppRestyleTheme['colors']): NotificationsSectionModel[] {
  return [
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
          iconColor: colors.notificationFeedHeartIcon,
          iconBackground: colors.notificationFeedTrayNeutral,
          avatarUri: 'https://www.figma.com/api/mcp/asset/54100477-3b08-4c79-bbdc-df3ec906405d',
          iconBadgeName: { ios: 'heart.fill', android: 'favorite', web: 'favorite' } as const,
          iconBadgeBackground: colors.notificationFeedBadgeBg,
          iconBadgeColor: colors.notificationFeedBadgeGlyph,
          unread: true,
        },
        {
          id: 'expiration-soon',
          title: 'Срок размещения истекает',
          message: 'Ваше объявление скоро станет скрытым. Продлите размещение',
          time: '2 ч назад',
          iconName: { ios: 'clock.fill', android: 'schedule', web: 'schedule' } as const,
          iconColor: colors.notificationFeedInfoIcon,
          iconBackground: colors.notificationFeedInfoWash,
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
          iconColor: colors.notificationFeedWarningIcon,
          iconBackground: colors.notificationFeedWarningWash,
        },
        {
          id: 'activated',
          title: 'Мы активировали ваши объявления',
          message: 'Ваш товар теперь виден покупателям! Начинайте получать отклики',
          time: '10.11.25',
          iconName: { ios: 'bag.fill', android: 'shopping_bag', web: 'shopping_bag' } as const,
          iconColor: colors.notificationFeedSuccessIcon,
          iconBackground: colors.notificationFeedSuccessWash,
        },
        {
          id: 'rejected',
          title: 'Объявление отклонено',
          message: 'Ваше объявление не прошло проверку. Исправьте ошибки',
          time: '10.11.25',
          iconName: { ios: 'exclamationmark.triangle.fill', android: 'warning', web: 'warning' } as const,
          iconColor: colors.notificationFeedHeartIcon,
          iconBackground: colors.notificationFeedCriticalWash,
        },
        {
          id: 'moderation',
          title: 'Объявление на модерации',
          message: 'Мы проверяем ваше объявление. Обычно это занимает несколько минут',
          time: '10.11.25',
          iconName: { ios: 'hourglass', android: 'hourglass_empty', web: 'hourglass_empty' } as const,
          iconColor: colors.notificationFeedInfoIcon,
          iconBackground: colors.notificationFeedInfoWash,
        },
        {
          id: 'review',
          title: 'Новый отзыв',
          message: 'Вам оставили отзыв! Посмотрите, что думают о вас покупатели',
          time: '10.11.25',
          iconName: { ios: 'message.fill', android: 'chat', web: 'chat' } as const,
          iconColor: colors.notificationFeedSuccessIcon,
          iconBackground: colors.notificationFeedSuccessWash,
        },
        {
          id: 'confirm-email',
          title: 'Подтвердите e-mail',
          message: 'Для полноценного использования аккаунта подтвердите свой e-mail',
          time: '10.11.25',
          iconName: { ios: 'envelope.fill', android: 'mail', web: 'mail' } as const,
          iconColor: colors.notificationFeedCautionIcon,
          iconBackground: colors.notificationFeedCautionWash,
        },
      ],
    },
  ];
}

export const NotificationsScreen = memo(function NotificationsScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { visible, show, hide } = useModalVisible();

  const screenBg = colors.settingsScreenCanvas;
  const sections = useMemo(() => buildNotificationSections(colors), [colors]);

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
    [screenBg, headerTitle, sections, onPressBack, insets.bottom, onPressNotification]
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
