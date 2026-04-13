import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { PushNotificationPromptModal } from '@/components/Modal';
import { activeDotSlot, slotFullyPreviewSeen } from '@/components/Modal/PushNotificationPromptModal';
import { FONT_FAMILY } from '@/constants/fontFamily';
import { appRestyleThemeLight } from '@/theme/restyleTheme';

const L = appRestyleThemeLight.colors;

/**
 * Cosmos: поток пуш → staging → Home без MMKV/RTK.
 * Прод: `useHomeNotificationPushPrompt` + `PushNotificationPromptModal`.
 */

const DEMO = {
  primary: 'Перейти в ленту',
  secondary: 'Закрыть',
} as const;

const FLOW_STEPS = [
  '1. Пуш → staging (MMKV), очередь с unshift (новее — ближе к голове).',
  '2. На фокусе Home показываем модалку, если promptPending.',
  '3. Заголовок/текст — из feed при совпадении id; иначе из payload / fallback.',
  '4. Пейджер: ровно три точки; длинная очередь → три слота. Просмотр id зеленит сегмент; текущий слот ярче; у текста — зелёная полоса слева.',
  '5. Primary: «Перейти в ленту» — mark read → снять id → пусто: экран списка уведомлений.',
  '6. Закрыть — acknowledge без навигации; reconcile чистит id по feed.',
] as const;

function FlowOverview() {
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.flowTitle}>Поток: пуш → staging → Home → модалка</Text>
      {FLOW_STEPS.map((line) => (
        <Text key={line} style={styles.flowLine}>
          {line}
        </Text>
      ))}
      <View style={styles.diagramBox}>
        <Text style={styles.diagramTitle}>Схема</Text>
        <Text style={styles.diagramMono}>
          {`Push → MMKV queue\n  → Home focus\n  → modal: 3 dots + previewSeen ids\n  → primary → markRead → navigate | refresh`}
        </Text>
      </View>
    </ScrollView>
  );
}

function ModalSingle() {
  return (
    <View style={styles.modalHost}>
      <PushNotificationPromptModal
        visible
        title='Ответ на ваше объявление'
        body='Покупатель оставил сообщение в чате.'
        queueCurrent={1}
        queueTotal={1}
        onQueuePrev={() => {}}
        onQueueNext={() => {}}
        bodyPreviewSeen
        primaryLabel={DEMO.primary}
        secondaryLabel={DEMO.secondary}
        onPrimaryPress={() => {}}
        onSecondaryPress={() => {}}
        testIDPrefix='fixture-push-prompt-single'
        a11yCopy={{
          prevNotificationLabel: 'Предыдущее уведомление',
          nextNotificationLabel: 'Следующее уведомление',
        }}
      />
    </View>
  );
}

function ModalQueueMiddle() {
  const total = 3;
  const itemIds = ['qa', 'qb', 'qc'];
  const previewSeen: Record<string, true> = { qa: true, qb: true };
  const activeSlot = activeDotSlot(1, total);
  const pagerDots = {
    activeSlot,
    slotFullySeen: [
      slotFullyPreviewSeen(0, total, itemIds, previewSeen),
      slotFullyPreviewSeen(1, total, itemIds, previewSeen),
      slotFullyPreviewSeen(2, total, itemIds, previewSeen),
    ] as [boolean, boolean, boolean],
  };
  return (
    <View style={styles.modalHost}>
      <PushNotificationPromptModal
        visible
        title='Новый отзыв'
        body='Текст уведомления без строки «N из M» — три точки справа.'
        queueCurrent={2}
        queueTotal={total}
        pagerDots={pagerDots}
        bodyPreviewSeen={Boolean(previewSeen.qb)}
        onQueuePrev={() => {}}
        onQueueNext={() => {}}
        primaryLabel={DEMO.primary}
        secondaryLabel={DEMO.secondary}
        onPrimaryPress={() => {}}
        onSecondaryPress={() => {}}
        testIDPrefix='fixture-push-prompt-queue'
        a11yCopy={{
          prevNotificationLabel: 'Предыдущее уведомление',
          nextNotificationLabel: 'Следующее уведомление',
        }}
      />
    </View>
  );
}

function ModalLoading() {
  return (
    <View style={styles.modalHost}>
      <PushNotificationPromptModal
        visible
        title='Загрузка…'
        body='Получаем текст уведомления…'
        queueCurrent={1}
        queueTotal={1}
        onQueuePrev={() => {}}
        onQueueNext={() => {}}
        bodyPreviewSeen={false}
        primaryLabel={DEMO.primary}
        secondaryLabel={DEMO.secondary}
        onPrimaryPress={() => {}}
        onSecondaryPress={() => {}}
        testIDPrefix='fixture-push-prompt-loading'
        a11yCopy={{
          prevNotificationLabel: 'Предыдущее уведомление',
          nextNotificationLabel: 'Следующее уведомление',
        }}
      />
    </View>
  );
}

function ModalPrimaryLoading() {
  return (
    <View style={styles.modalHost}>
      <PushNotificationPromptModal
        visible
        title='Сообщение в чате'
        body='Текст из ленты после загрузки.'
        queueCurrent={1}
        queueTotal={1}
        onQueuePrev={() => {}}
        onQueueNext={() => {}}
        bodyPreviewSeen={false}
        primaryLabel={DEMO.primary}
        secondaryLabel={DEMO.secondary}
        primaryLoading
        onPrimaryPress={() => {}}
        onSecondaryPress={() => {}}
        testIDPrefix='fixture-push-prompt-primary-loading'
        a11yCopy={{
          prevNotificationLabel: 'Предыдущее уведомление',
          nextNotificationLabel: 'Следующее уведомление',
        }}
      />
    </View>
  );
}

const QUEUE = [
  { id: 'q0', title: 'Сообщение в чате', body: 'Первое в очереди (новее).' },
  { id: 'q1', title: 'Отзыв к объявлению', body: 'Второе.' },
  { id: 'q2', title: 'Модерация', body: 'Последнее — primary открывает ленту после mark-read.' },
] as const;

function InteractiveQueue() {
  const [index, setIndex] = React.useState(0);
  const [previewSeenIds, setPreviewSeenIds] = React.useState<Record<string, true>>({});
  const total = QUEUE.length;
  const head = QUEUE[index];
  const itemIds = QUEUE.map((x) => x.id);

  React.useLayoutEffect(() => {
    const id = head.id;
    setPreviewSeenIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, [head.id]);

  const activeSlot = activeDotSlot(index, total);
  const pagerDots = {
    activeSlot,
    slotFullySeen: [
      slotFullyPreviewSeen(0, total, itemIds, previewSeenIds),
      slotFullyPreviewSeen(1, total, itemIds, previewSeenIds),
      slotFullyPreviewSeen(2, total, itemIds, previewSeenIds),
    ] as [boolean, boolean, boolean],
  };

  const onPrimary = () => {
    Alert.alert('Cosmos', 'В проде: mark read → снять id; если очередь пуста — экран уведомлений.');
  };

  return (
    <View style={styles.interactiveWrap}>
      <Text style={styles.interactiveHint}>
        Три точки; зелёный слот — все элементы сегмента открывали; текущий — крупнее. Листайте ‹ ›.
      </Text>
      <Pressable
        style={styles.resetBtn}
        onPress={() => {
          setIndex(0);
          setPreviewSeenIds({});
        }}
      >
        <Text style={styles.resetBtnText}>Сброс на 1-е</Text>
      </Pressable>
      <PushNotificationPromptModal
        visible
        title={head.title}
        body={head.body}
        queueCurrent={index + 1}
        queueTotal={total}
        pagerDots={pagerDots}
        bodyPreviewSeen={Boolean(previewSeenIds[head.id])}
        onQueuePrev={() => setIndex((i) => Math.max(0, i - 1))}
        onQueueNext={() => setIndex((i) => Math.min(total - 1, i + 1))}
        primaryLabel={DEMO.primary}
        secondaryLabel={DEMO.secondary}
        onPrimaryPress={onPrimary}
        onSecondaryPress={() => Alert.alert('Cosmos', 'Закрыть / acknowledge')}
        testIDPrefix='fixture-push-prompt-interactive'
        a11yCopy={{
          prevNotificationLabel: 'Предыдущее уведомление',
          nextNotificationLabel: 'Следующее уведомление',
        }}
      />
    </View>
  );
}

function ModalFifteenLongQueue() {
  const total = 15;
  const itemIds = Array.from({ length: total }, (_, i) => `long-${i}`);
  const previewSeen: Record<string, true> = {};
  for (let i = 0; i < 5; i += 1) previewSeen[itemIds[i]!] = true;
  previewSeen[itemIds[7]!] = true;
  const currentIndex = 7;
  const activeSlot = activeDotSlot(currentIndex, total);
  const pagerDots = {
    activeSlot,
    slotFullySeen: [
      slotFullyPreviewSeen(0, total, itemIds, previewSeen),
      slotFullyPreviewSeen(1, total, itemIds, previewSeen),
      slotFullyPreviewSeen(2, total, itemIds, previewSeen),
    ] as [boolean, boolean, boolean],
  };
  return (
    <View style={styles.modalHost}>
      <PushNotificationPromptModal
        visible
        title='15 элементов в очереди'
        body='Точек всего три: левый сегмент полностью «просмотрен», активен средний слот (8/15).'
        queueCurrent={currentIndex + 1}
        queueTotal={total}
        pagerDots={pagerDots}
        bodyPreviewSeen={Boolean(previewSeen[itemIds[currentIndex]!])}
        onQueuePrev={() => {}}
        onQueueNext={() => {}}
        primaryLabel={DEMO.primary}
        secondaryLabel={DEMO.secondary}
        onPrimaryPress={() => {}}
        onSecondaryPress={() => {}}
        testIDPrefix='fixture-push-prompt-fifteen'
        a11yCopy={{
          prevNotificationLabel: 'Предыдущее уведомление',
          nextNotificationLabel: 'Следующее уведомление',
        }}
      />
    </View>
  );
}

export default {
  FlowOverview: () => <FlowOverview />,
  ModalSingle: () => <ModalSingle />,
  ModalQueueMiddle: () => <ModalQueueMiddle />,
  ModalFifteenLongQueue: () => <ModalFifteenLongQueue />,
  ModalLoading: () => <ModalLoading />,
  ModalPrimaryLoading: () => <ModalPrimaryLoading />,
  InteractiveQueue: () => <InteractiveQueue />,
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 32,
  },
  flowTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: L.notificationTitle,
    marginBottom: 10,
  },
  flowLine: {
    fontSize: 13,
    lineHeight: 20,
    color: L.figmaTextSecondary,
    marginBottom: 8,
  },
  diagramBox: {
    marginTop: 16,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: L.settingsRowSeparator,
    backgroundColor: L.figmaBgTertiary,
  },
  diagramTitle: {
    fontSize: 12,
    color: L.notificationMeta,
    marginBottom: 8,
  },
  diagramMono: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: FONT_FAMILY.spaceMono,
    color: L.notificationTitle,
  },
  modalHost: {
    flex: 1,
  },
  interactiveWrap: {
    flex: 1,
  },
  interactiveHint: {
    fontSize: 12,
    color: L.notificationMeta,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 6,
  },
  resetBtn: {
    alignSelf: 'flex-start',
    marginLeft: 16,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: L.settingsCardBorder,
  },
  resetBtnText: {
    fontSize: 12,
    color: L.notificationTitle,
  },
});

