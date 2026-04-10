/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ActionModal } from '@/components/Modal/ActionModal';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { AppRestyleTheme } from '@/theme';
import { appRestyleThemeLight } from '@/theme/restyleTheme';
import type { NotificationsSectionModel } from './Notifications.types';
import { NotificationsView } from './Notifications.screen';

const L = appRestyleThemeLight.colors;

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>{children}</LinguiProvider>
    </SafeAreaProvider>
  );
}

const copyStub = {
  headerTitle: 'Уведомления',
  emptyTitle: 'Уведомления пусты',
  emptySubtitle: 'Уведомления появятся здесь после их прочтения',
  initialLoadingTitle: 'Загрузка...',
  initialLoadingSubtitle: 'Готовим ленту уведомлений',
  feedErrorTitle: 'Не удалось загрузить уведомления',
  feedErrorSubtitle: 'Проверьте подключение к интернету и попробуйте снова.',
  readAllLabel: 'Прочитать всё',
  hideLabel: 'Скрыть',
  closeLabel: 'Закрыть',
  goActionLabel: 'Перейти',
  fallbackNotificationTitle: 'Уведомление',
  timeAgoMinutes: (minutes: number) => `${minutes} мин назад`,
  timeAgoHours: (hours: number) => `${hours} ч назад`,
  sectionLabels: { today: 'Сегодня', yesterday: 'Вчера', earlier: 'Ранее' },
};

function mkItem(params: {
  id: string;
  title: string;
  message: string;
  time: string;
  unread?: boolean;
  avatarUri?: string;
  actionUrl?: string;
  actionLabel?: string;
  level?: 'neutral' | 'info' | 'success' | 'caution';
}) {
  const level = params.level ?? 'neutral';
  const palette: Record<
    NonNullable<typeof level>,
    Pick<
      AppRestyleTheme['colors'],
      'notificationTitle' | 'notificationFeedTrayNeutral' | 'notificationFeedInfoIcon' | 'notificationFeedInfoWash' | 'notificationFeedSuccessIcon' | 'notificationFeedSuccessWash' | 'notificationFeedCautionIcon' | 'notificationFeedCautionWash'
    >
  > = {
    neutral: {
      notificationTitle: L.notificationTitle,
      notificationFeedTrayNeutral: L.notificationFeedTrayNeutral,
      notificationFeedInfoIcon: L.notificationFeedInfoIcon,
      notificationFeedInfoWash: L.notificationFeedInfoWash,
      notificationFeedSuccessIcon: L.notificationFeedSuccessIcon,
      notificationFeedSuccessWash: L.notificationFeedSuccessWash,
      notificationFeedCautionIcon: L.notificationFeedCautionIcon,
      notificationFeedCautionWash: L.notificationFeedCautionWash,
    },
    info: {
      notificationTitle: L.notificationTitle,
      notificationFeedTrayNeutral: L.notificationFeedTrayNeutral,
      notificationFeedInfoIcon: L.notificationFeedInfoIcon,
      notificationFeedInfoWash: L.notificationFeedInfoWash,
      notificationFeedSuccessIcon: L.notificationFeedSuccessIcon,
      notificationFeedSuccessWash: L.notificationFeedSuccessWash,
      notificationFeedCautionIcon: L.notificationFeedCautionIcon,
      notificationFeedCautionWash: L.notificationFeedCautionWash,
    },
    success: {
      notificationTitle: L.notificationTitle,
      notificationFeedTrayNeutral: L.notificationFeedTrayNeutral,
      notificationFeedInfoIcon: L.notificationFeedInfoIcon,
      notificationFeedInfoWash: L.notificationFeedInfoWash,
      notificationFeedSuccessIcon: L.notificationFeedSuccessIcon,
      notificationFeedSuccessWash: L.notificationFeedSuccessWash,
      notificationFeedCautionIcon: L.notificationFeedCautionIcon,
      notificationFeedCautionWash: L.notificationFeedCautionWash,
    },
    caution: {
      notificationTitle: L.notificationTitle,
      notificationFeedTrayNeutral: L.notificationFeedTrayNeutral,
      notificationFeedInfoIcon: L.notificationFeedInfoIcon,
      notificationFeedInfoWash: L.notificationFeedInfoWash,
      notificationFeedSuccessIcon: L.notificationFeedSuccessIcon,
      notificationFeedSuccessWash: L.notificationFeedSuccessWash,
      notificationFeedCautionIcon: L.notificationFeedCautionIcon,
      notificationFeedCautionWash: L.notificationFeedCautionWash,
    },
  };

  const isSuccess = level === 'success';
  const isInfo = level === 'info';
  const isCaution = level === 'caution';
  const iconName = isSuccess ? 'checkmark.circle' : isCaution ? 'exclamationmark.triangle' : isInfo ? 'bell' : 'message';

  return {
    id: params.id,
    title: params.title,
    message: params.message,
    time: params.time,
    iconName,
    iconColor: isSuccess
      ? palette[level].notificationFeedSuccessIcon
      : isCaution
        ? palette[level].notificationFeedCautionIcon
        : isInfo
          ? palette[level].notificationFeedInfoIcon
          : palette[level].notificationTitle,
    iconBackground: isSuccess
      ? palette[level].notificationFeedSuccessWash
      : isCaution
        ? palette[level].notificationFeedCautionWash
        : isInfo
          ? palette[level].notificationFeedInfoWash
          : palette[level].notificationFeedTrayNeutral,
    unread: params.unread,
    avatarUri: params.avatarUri,
    actionUrl: params.actionUrl,
    actionLabel: params.actionLabel,
  };
}

function mkManyItemsSections(count: number): NotificationsSectionModel[] {
  const items = Array.from({ length: count }).map((_, idx) =>
    mkItem({
      id: `n-${idx + 1}`,
      title: `Уведомление #${idx + 1}`,
      message: idx % 3 === 0 ? 'Очень длинное сообщение, чтобы проверить переносы и высоту карточки в ленте уведомлений.' : 'Короткое сообщение.',
      time: `${10 + (idx % 12)}:${(idx * 7) % 60}`.padStart(2, '0'),
      unread: idx % 4 === 0,
      level: idx % 10 === 0 ? 'caution' : idx % 7 === 0 ? 'success' : 'neutral',
    }),
  );

  return [
    { id: 'today', title: 'Сегодня', data: items.slice(0, Math.min(10, items.length)) as any },
    { id: 'earlier', title: 'Ранее', data: items.slice(Math.min(10, items.length)) as any },
  ];
}

function BaseView(params: {
  sections: NotificationsSectionModel[];
  bottomInset?: number;
  isInitialLoading?: boolean;
  isFeedError?: boolean;
  isRefreshing?: boolean;
  withReadAll?: boolean;
  screenBg?: string;
}) {
  return (
    <NotificationsView
      screenBg={params.screenBg ?? L.settingsScreenCanvas}
      copy={copyStub}
      sections={params.sections}
      onPressBack={() => Alert.alert('Notifications fixture', 'Back')}
      bottomInset={params.bottomInset ?? 0}
      onPressNotification={(item) => Alert.alert('Notifications fixture', `Open: ${item.id}`)}
      onEndReached={() => Alert.alert('Notifications fixture', 'End reached')}
      isInitialLoading={params.isInitialLoading}
      isFeedError={params.isFeedError}
      isRefreshing={params.isRefreshing}
      onRefresh={() => Alert.alert('Notifications fixture', 'Refresh')}
      onReadAll={params.withReadAll ? () => Alert.alert('Notifications fixture', 'Read all') : undefined}
    />
  );
}

function ModalOpenedDemo() {
  return (
    <View style={styles.modalWrap}>
      <BaseView
        withReadAll
        sections={[
          {
            id: 'today',
            title: 'Сегодня',
            data: [
              mkItem({
                id: 'n-action',
                title: 'Проверьте безопасность аккаунта',
                message:
                  'У вас включено мало факторов защиты. Перейдите в настройки, чтобы включить дополнительные меры безопасности.',
                time: 'сейчас',
                unread: true,
                actionUrl: 'satib://profile/security',
                actionLabel: 'Открыть',
                level: 'caution',
              }),
            ] as any,
          },
        ]}
      />
      <ActionModal
        visible
        title='Проверьте безопасность аккаунта'
        description='У вас включено мало факторов защиты. Перейдите в настройки, чтобы включить дополнительные меры безопасности.'
        primaryLabel={copyStub.hideLabel}
        secondaryLabel={copyStub.closeLabel}
        tertiaryLabel='Открыть'
        onPrimaryPress={() => Alert.alert('Notifications fixture', 'Hide')}
        onSecondaryPress={() => Alert.alert('Notifications fixture', 'Close')}
        onTertiaryPress={() => Alert.alert('Notifications fixture', 'Go')}
        testIDPrefix='notification-details-modal'
      />
    </View>
  );
}

export default {
  Default: () => (
    <WithProviders>
      <BaseView
        withReadAll
        sections={[
          {
            id: 'today',
            title: 'Сегодня',
            data: [
              mkItem({
                id: 'n-1',
                title: 'Новый комментарий',
                message: 'Пользователь оставил комментарий к вашему объявлению.',
                time: '12:07',
                unread: true,
                level: 'info',
              }),
              mkItem({
                id: 'n-2',
                title: 'Оплата успешна',
                message: 'Платёж прошёл, доступ активирован.',
                time: '09:14',
                unread: false,
                level: 'success',
              }),
            ] as any,
          },
          {
            id: 'earlier',
            title: 'Ранее',
            data: [
              mkItem({
                id: 'n-3',
                title: 'Системное уведомление',
                message: 'Проверьте настройки безопасности в профиле.',
                time: '2 дня назад',
                unread: true,
                level: 'caution',
              }),
            ] as any,
          },
        ]}
      />
    </WithProviders>
  ),

  InitialLoading: () => (
    <WithProviders>
      <BaseView withReadAll sections={[]} isInitialLoading />
    </WithProviders>
  ),

  FeedError: () => (
    <WithProviders>
      <BaseView withReadAll sections={[]} isFeedError />
    </WithProviders>
  ),

  Empty: () => (
    <WithProviders>
      <BaseView withReadAll sections={[]} />
    </WithProviders>
  ),

  RefreshingOverlay: () => (
    <WithProviders>
      <BaseView withReadAll sections={mkManyItemsSections(18)} isRefreshing />
    </WithProviders>
  ),

  LongText: () => (
    <WithProviders>
      <BaseView
        withReadAll
        sections={[
          {
            id: 'today',
            title: 'Сегодня',
            data: [
              mkItem({
                id: 'n-long-1',
                title:
                  'Очень длинный заголовок уведомления, который должен переноситься на несколько строк и не ломать разметку',
                message:
                  'Очень длинное сообщение уведомления: проверяем переносы, высоту карточки, и то, что кнопка "прочитать всё" в хедере не перекрывается.',
                time: 'сейчас',
                unread: true,
                level: 'info',
              }),
            ] as any,
          },
        ]}
      />
    </WithProviders>
  ),

  ManyItems_60: () => (
    <WithProviders>
      <BaseView withReadAll sections={mkManyItemsSections(60)} />
    </WithProviders>
  ),

  WithAvatar: () => (
    <WithProviders>
      <BaseView
        withReadAll
        sections={[
          {
            id: 'today',
            title: 'Сегодня',
            data: [
              mkItem({
                id: 'n-avatar',
                title: 'Новое сообщение',
                message: 'Вам написали в чате.',
                time: 'сейчас',
                unread: true,
                avatarUri: 'https://picsum.photos/64',
                level: 'info',
              }),
            ] as any,
          },
        ]}
      />
    </WithProviders>
  ),

  ModalOpened: () => (
    <WithProviders>
      <ModalOpenedDemo />
    </WithProviders>
  ),

  NoInsets: () => (
    <WithProviders>
      <BaseView withReadAll bottomInset={0} sections={mkManyItemsSections(24)} />
    </WithProviders>
  ),
};

const styles = StyleSheet.create({
  modalWrap: {
    flex: 1,
  },
});

