/* eslint-disable lingui/no-unlocalized-strings */
import { useTheme } from '@shopify/restyle';
import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { ActionModal } from '@/components/Modal/ActionModal';
import type { AppRestyleTheme } from '@/theme';
import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { NotificationsView } from './Notifications.screen';
import type { NotificationsSectionModel } from './Notifications.types';
import { buildNotificationSections, computeNotificationTimeParts } from './utils/notificationFeedVm';

const L = appRestyleThemeLight.colors;

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>{children}</LinguiProvider>
    </SafeAreaProvider>
  );
}

const sectionsStub: NotificationsSectionModel[] = [
  {
    id: 'today',
    title: 'Сегодня',
    data: [
      {
        id: 'n-1',
        title: 'Новый комментарий',
        message: 'Пользователь оставил комментарий к вашему объявлению.',
        time: '12:07',
        iconName: 'message',
        iconColor: L.notificationTitle,
        iconBackground: L.notificationFeedTrayNeutral,
        unread: true,
        iconBadgeName: 'checkmark.circle',
        iconBadgeBackground: L.notificationTitle,
        iconBadgeColor: L.figmaTextInverse,
      },
      {
        id: 'n-2',
        title: 'Оплата успешна',
        message: 'Платёж прошёл, доступ активирован.',
        time: '09:14',
        iconName: 'checkmark.circle',
        iconColor: L.notificationFeedSuccessIcon,
        iconBackground: L.notificationFeedSuccessWash,
        unread: false,
      },
    ],
  },
  {
    id: 'earlier',
    title: 'Ранее',
    data: [
      {
        id: 'n-3',
        title: 'Доставка в пути',
        message: 'Курьер забрал заказ и едет к вам.',
        time: 'вчера',
        iconName: 'truck.box',
        iconColor: L.notificationFeedInfoIcon,
        iconBackground: L.notificationFeedInfoWash,
        unread: false,
      },
      {
        id: 'n-4',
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
      },
    ],
  },
];

const copyStub = {
  headerTitle: 'Уведомления',
  emptyTitle: 'Уведомления пусты',
  emptySubtitle: 'Уведомления появятся здесь после их прочтения',
  initialLoadingTitle: 'Загрузка...',
  initialLoadingSubtitle: 'Не надо печалиться, мы уже работаем над этим делом и готовим списки для отображения',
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

type FeedItemStub = {
  id: string;
  createdAt: string;
  readAt: string | null;
  dismissedAt: string | null;
  ui?: { title?: string; message?: string; level?: string; actionLabel?: string; actionUrl?: string } | null;
  meta?: Record<string, unknown> | null;
};

const FIXED_NOW = new Date('2026-03-25T10:00:00.000Z');

function formatTimeStub(createdAt: string, now: Date) {
  const parts = computeNotificationTimeParts(createdAt, now);
  if (parts.kind === 'minutesAgo') return copyStub.timeAgoMinutes(parts.minutes);
  if (parts.kind === 'hoursAgo') return copyStub.timeAgoHours(parts.hours);
  if (parts.kind === 'date') return parts.value;
  return '';
}

function mkItem(params: {
  id: string;
  createdAt: string;
  title: string;
  message: string;
  level?: 'INFO' | 'SUCCESS' | 'WARNING' | 'CRITICAL' | 'ERROR';
  read?: boolean;
}): FeedItemStub {
  return {
    id: params.id,
    createdAt: params.createdAt,
    readAt: params.read ? params.createdAt : null,
    dismissedAt: null,
    ui: { title: params.title, message: params.message, level: params.level ?? 'INFO' },
    meta: null,
  };
}

const initialFeedItems: FeedItemStub[] = [
  mkItem({
    id: 'n1',
    createdAt: '2026-03-25T09:00:00.000Z',
    title: 'Новый комментарий',
    message: 'Пользователь оставил комментарий к вашему объявлению.',
    level: 'INFO',
    read: false,
  }),
  mkItem({
    id: 'n2',
    createdAt: '2026-03-24T18:00:00.000Z',
    title: 'Оплата успешна',
    message: 'Платёж прошёл, доступ активирован.',
    level: 'SUCCESS',
    read: true,
  }),
  mkItem({
    id: 'n3',
    createdAt: '2026-03-10T11:00:00.000Z',
    title: 'Доставка в пути',
    message: 'Курьер забрал заказ и едет к вам.',
    level: 'WARNING',
    read: false,
  }),
];

function StatefulActionsDemo() {
  const theme = useTheme<AppRestyleTheme>();
  const [items, setItems] = React.useState<FeedItemStub[]>(() => initialFeedItems);
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  const sections = React.useMemo(
    () =>
      buildNotificationSections({
        items: items.filter((x) => !x.dismissedAt) as any,
        colors: theme.colors,
        now: FIXED_NOW,
        labels: { today: 'Сегодня', yesterday: 'Вчера', earlier: 'Ранее' },
        formatTime: formatTimeStub,
        fallbackTitle: copyStub.fallbackNotificationTitle,
      }),
    [items, theme.colors]
  );

  const byId = React.useMemo(() => new Map(items.map((x) => [x.id, x])), [items]);
  const selected = selectedId ? byId.get(selectedId) ?? null : null;
  const modalVisible = Boolean(selectedId && selected);

  const markReadLocal = React.useCallback((id: string, readAt: string) => {
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, readAt } : x)));
  }, []);

  const onPressNotification = React.useCallback(
    (vmItem: { id: string; unread?: boolean }) => {
      setSelectedId(vmItem.id);
      if (vmItem.unread) {
        // Имитируем «сервер вернул дату прочтения», но без refetch.
        markReadLocal(vmItem.id, FIXED_NOW.toISOString());
      }
    },
    [markReadLocal]
  );

  const onReadAll = React.useCallback(() => {
    setItems((prev) => prev.map((x) => (x.readAt ? x : { ...x, readAt: FIXED_NOW.toISOString() })));
  }, []);

  const onDismissSelected = React.useCallback(() => {
    if (!selectedId) return;
    setItems((prev) => prev.map((x) => (x.id === selectedId ? { ...x, dismissedAt: FIXED_NOW.toISOString() } : x)));
    setSelectedId(null);
  }, [selectedId]);

  const hideModal = React.useCallback(() => setSelectedId(null), []);

  const onRefresh = React.useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 650);
  }, []);

  const onEndReached = React.useCallback(() => {
    setItems((prev) => {
      const n = prev.length + 1;
      return [
        ...prev,
        mkItem({
          id: `n${n}`,
          createdAt: '2026-03-25T09:30:00.000Z',
          title: `Новое уведомление #${n}`,
          message: 'Добавлено через load more.',
          level: 'INFO',
          read: false,
        }),
      ];
    });
  }, []);

  return (
    <View style={styles.demoWrap}>
      <View style={styles.demoToolbar}>
        <Pressable style={styles.demoBtn} onPress={onEndReached}>
          <Text style={styles.demoBtnText}>Load more</Text>
        </Pressable>
        <Pressable style={styles.demoBtn} onPress={onRefresh}>
          <Text style={styles.demoBtnText}>Refresh</Text>
        </Pressable>
        <Pressable style={styles.demoBtn} onPress={onReadAll}>
          <Text style={styles.demoBtnText}>Read all</Text>
        </Pressable>
        <Pressable
          style={styles.demoBtn}
          onPress={() => {
            const firstUnread = sections.flatMap((s) => s.data).find((x) => x.unread);
            if (!firstUnread) {
              Alert.alert('Notifications fixture', 'Нет непрочитанных');
              return;
            }
            onPressNotification(firstUnread);
          }}
        >
          <Text style={styles.demoBtnText}>Open first unread</Text>
        </Pressable>
      </View>

      <NotificationsView
        screenBg={theme.colors.settingsScreenCanvas}
        copy={copyStub}
        sections={sections as unknown as NotificationsSectionModel[]}
        onPressBack={() => Alert.alert('Notifications fixture', 'Back')}
        bottomInset={0}
        onPressNotification={onPressNotification as any}
        onEndReached={onEndReached}
        isRefreshing={isRefreshing}
        onRefresh={onRefresh}
        onReadAll={onReadAll}
      />

      <ActionModal
        visible={modalVisible}
        title={selected?.ui?.title ?? ''}
        description={selected?.ui?.message ?? ''}
        primaryLabel={copyStub.hideLabel}
        secondaryLabel={copyStub.closeLabel}
        onPrimaryPress={onDismissSelected}
        onSecondaryPress={hideModal}
        testIDPrefix="notification-details-modal"
      />
    </View>
  );
}

export default {
  InitialLoadingOverlay: () => (
    <WithProviders>
      <NotificationsView
        screenBg={L.settingsScreenCanvas}
        copy={copyStub}
        sections={[]}
        onPressBack={() => Alert.alert('Notifications fixture', 'Back')}
        bottomInset={0}
        isInitialLoading
        isFeedError={false}
        isRefreshing={false}
        onRefresh={() => undefined}
        onReadAll={() => Alert.alert('Notifications fixture', 'Read all')}
      />
    </WithProviders>
  ),
  FeedErrorOverlay: () => (
    <WithProviders>
      <NotificationsView
        screenBg={L.settingsScreenCanvas}
        copy={copyStub}
        sections={[]}
        onPressBack={() => Alert.alert('Notifications fixture', 'Back')}
        bottomInset={0}
        isInitialLoading={false}
        isFeedError
        isRefreshing={false}
        onRefresh={() => Alert.alert('Notifications fixture', 'Retry feed')}
        onReadAll={() => Alert.alert('Notifications fixture', 'Read all')}
      />
    </WithProviders>
  ),
  Empty: () => (
    <WithProviders>
      <NotificationsView
        screenBg={L.settingsScreenCanvas}
        copy={copyStub}
        sections={[]}
        onPressBack={() => Alert.alert('Notifications fixture', 'Back')}
        bottomInset={0}
        isRefreshing={false}
        onRefresh={() => undefined}
        onReadAll={() => Alert.alert('Notifications fixture', 'Read all')}
      />
    </WithProviders>
  ),
  StatefulActionsDemo: () => (
    <WithProviders>
      <StatefulActionsDemo />
    </WithProviders>
  ),
  WithItems: () => (
    <WithProviders>
      <NotificationsView
        screenBg={L.settingsScreenCanvas}
        copy={copyStub}
        sections={sectionsStub}
        onPressBack={() => Alert.alert('Notifications fixture', 'Back')}
        bottomInset={0}
        onPressNotification={(item) => Alert.alert('Notifications fixture', `Open: ${item.id}`)}
        onEndReached={() => Alert.alert('Notifications fixture', 'End reached')}
        isRefreshing={false}
        onRefresh={() => Alert.alert('Notifications fixture', 'Refresh')}
        onReadAll={() => Alert.alert('Notifications fixture', 'Read all')}
      />
    </WithProviders>
  ),
  RefreshingOverlay: () => (
    <WithProviders>
      <NotificationsView
        screenBg={L.settingsScreenCanvas}
        copy={copyStub}
        sections={sectionsStub}
        onPressBack={() => Alert.alert('Notifications fixture', 'Back')}
        bottomInset={0}
        onPressNotification={(item) => Alert.alert('Notifications fixture', `Open: ${item.id}`)}
        isRefreshing
        onRefresh={() => undefined}
        onReadAll={() => Alert.alert('Notifications fixture', 'Read all')}
      />
    </WithProviders>
  ),
  WithoutReadAllAction: () => (
    <WithProviders>
      <NotificationsView
        screenBg={L.settingsScreenCanvas}
        copy={copyStub}
        sections={sectionsStub}
        onPressBack={() => Alert.alert('Notifications fixture', 'Back')}
        bottomInset={0}
        onPressNotification={(item) => Alert.alert('Notifications fixture', `Open: ${item.id}`)}
        isRefreshing={false}
        onRefresh={() => undefined}
      />
    </WithProviders>
  ),
  WithAvatar: () => (
    <WithProviders>
      <NotificationsView
        screenBg={L.settingsScreenCanvas}
        copy={copyStub}
        sections={[
          {
            id: 'today',
            title: 'Сегодня',
            data: [
              {
                id: 'n-avatar',
                title: 'Новое сообщение',
                message: 'Вам написали в чате.',
                time: 'сейчас',
                iconName: 'message',
                iconColor: L.notificationTitle,
                iconBackground: L.notificationFeedTrayNeutral,
                avatarUri: 'https://picsum.photos/64',
                unread: true,
              },
            ],
          },
        ]}
        onPressBack={() => Alert.alert('Notifications fixture', 'Back')}
        bottomInset={0}
        onPressNotification={(item) => Alert.alert('Notifications fixture', `Open: ${item.id}`)}
        isRefreshing={false}
        onRefresh={() => undefined}
        onReadAll={() => Alert.alert('Notifications fixture', 'Read all')}
      />
    </WithProviders>
  ),
};

const styles = StyleSheet.create({
  demoWrap: {
    flex: 1,
  },
  demoToolbar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 6,
  },
  demoBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: L.settingsCardBorder,
    backgroundColor: L.notificationFeedTrayNeutral,
  },
  demoBtnText: {
    fontSize: 12,
    color: L.notificationTitle,
  },
});
