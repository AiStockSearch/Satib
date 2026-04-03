import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { PushNotificationPromptModal } from '@/screens/Home/components/PushNotificationPromptModal';

/**
 * Cosmos: поток пуш → staging → Home без MMKV/RTK.
 * Прод: `useHomeNotificationPushPrompt` + `PushNotificationPromptModal`.
 */

const DEMO = {
  primary: 'Перейти к сообщению',
  secondary: 'Закрыть',
} as const;

const FLOW_STEPS = [
  '1. Пуш → staging (MMKV), очередь с unshift (новее — ближе к голове).',
  '2. На фокусе Home показываем модалку, если promptPending.',
  '3. Заголовок/текст — из feed при совпадении id; иначе из payload / fallback.',
  '4. В шапке справа: пейджер (‹ ••• ›) — листать очередь без mark-read.',
  '5. Primary: «Перейти к сообщению» — mark read → снять id → пусто: в ленту уведомлений.',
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
          {`Push → MMKV queue\n  → Home focus\n  → modal: title + pager (1/N)\n  → primary → markRead → pop id → navigate | refresh`}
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
        primaryLabel={DEMO.primary}
        secondaryLabel={DEMO.secondary}
        onPrimaryPress={() => {}}
        onSecondaryPress={() => {}}
        testIDPrefix='fixture-push-prompt-single'
      />
    </View>
  );
}

function ModalQueueMiddle() {
  return (
    <View style={styles.modalHost}>
      <PushNotificationPromptModal
        visible
        title='Новый отзыв'
        body='Текст уведомления без строки «N из M» — счётчик только в пейджере справа.'
        queueCurrent={2}
        queueTotal={3}
        onQueuePrev={() => {}}
        onQueueNext={() => {}}
        primaryLabel={DEMO.primary}
        secondaryLabel={DEMO.secondary}
        onPrimaryPress={() => {}}
        onSecondaryPress={() => {}}
        testIDPrefix='fixture-push-prompt-queue'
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
        primaryLabel={DEMO.primary}
        secondaryLabel={DEMO.secondary}
        onPrimaryPress={() => {}}
        onSecondaryPress={() => {}}
        testIDPrefix='fixture-push-prompt-loading'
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
        primaryLabel={DEMO.primary}
        secondaryLabel={DEMO.secondary}
        primaryLoading
        onPrimaryPress={() => {}}
        onSecondaryPress={() => {}}
        testIDPrefix='fixture-push-prompt-primary-loading'
      />
    </View>
  );
}

const QUEUE = [
  { title: 'Сообщение в чате', body: 'Первое в очереди (новее).' },
  { title: 'Отзыв к объявлению', body: 'Второе.' },
  { title: 'Модерация', body: 'Последнее — primary открывает ленту после mark-read.' },
] as const;

function InteractiveQueue() {
  const [index, setIndex] = React.useState(0);
  const total = QUEUE.length;
  const head = QUEUE[index];

  const onPrimary = () => {
    Alert.alert('Cosmos', 'В проде: mark read → снять id; если очередь пуста — экран уведомлений.');
  };

  return (
    <View style={styles.interactiveWrap}>
      <Text style={styles.interactiveHint}>
        ‹ › и точки справа сверху листают превью; primary всегда «Перейти к сообщению».
      </Text>
      <Pressable style={styles.resetBtn} onPress={() => setIndex(0)}>
        <Text style={styles.resetBtnText}>Сброс на 1-е</Text>
      </Pressable>
      <PushNotificationPromptModal
        visible
        title={head.title}
        body={head.body}
        queueCurrent={index + 1}
        queueTotal={total}
        onQueuePrev={() => setIndex((i) => Math.max(0, i - 1))}
        onQueueNext={() => setIndex((i) => Math.min(total - 1, i + 1))}
        primaryLabel={DEMO.primary}
        secondaryLabel={DEMO.secondary}
        onPrimaryPress={onPrimary}
        onSecondaryPress={() => Alert.alert('Cosmos', 'Закрыть / acknowledge')}
        testIDPrefix='fixture-push-prompt-interactive'
      />
    </View>
  );
}

export default {
  FlowOverview: () => <FlowOverview />,
  ModalSingle: () => <ModalSingle />,
  ModalQueueMiddle: () => <ModalQueueMiddle />,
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
    color: '#1E1E1E',
    marginBottom: 10,
  },
  flowLine: {
    fontSize: 13,
    lineHeight: 20,
    color: '#333',
    marginBottom: 8,
  },
  diagramBox: {
    marginTop: 16,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    backgroundColor: '#FAFAFA',
  },
  diagramTitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  diagramMono: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'monospace',
    color: '#1E1E1E',
  },
  modalHost: {
    flex: 1,
  },
  interactiveWrap: {
    flex: 1,
  },
  interactiveHint: {
    fontSize: 12,
    color: '#666',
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
    borderColor: '#D8D8D8',
  },
  resetBtnText: {
    fontSize: 12,
    color: '#1E1E1E',
  },
});
