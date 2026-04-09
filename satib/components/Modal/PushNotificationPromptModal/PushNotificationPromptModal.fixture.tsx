/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { PushNotificationPromptModal } from './PushNotificationPromptModal';

const noop = () => undefined;

export default {
  SingleInQueue: () => (
    <PushNotificationPromptModal
      visible
      title="Включить уведомления?"
      body="Мы пришлём напоминание о статусе заказа."
      queueCurrent={1}
      queueTotal={1}
      bodyPreviewSeen={false}
      onQueuePrev={noop}
      onQueueNext={noop}
      primaryLabel="Разрешить"
      onPrimaryPress={noop}
      secondaryLabel="Не сейчас"
      onSecondaryPress={noop}
      testIDPrefix="fixture-push-prompt"
      a11yCopy={{
        prevNotificationLabel: 'Предыдущее уведомление',
        nextNotificationLabel: 'Следующее уведомление',
      }}
    />
  ),
  QueueFirst: () => (
    <PushNotificationPromptModal
      visible
      title="Уведомление 1"
      body="Текст первого уведомления."
      queueCurrent={1}
      queueTotal={3}
      pagerDots={{ activeSlot: 0, slotFullySeen: [false, false, false] }}
      bodyPreviewSeen={false}
      onQueuePrev={noop}
      onQueueNext={noop}
      primaryLabel="Разрешить"
      onPrimaryPress={noop}
      secondaryLabel="Не сейчас"
      onSecondaryPress={noop}
      testIDPrefix="fixture-push-prompt-first"
      a11yCopy={{
        prevNotificationLabel: 'Предыдущее уведомление',
        nextNotificationLabel: 'Следующее уведомление',
      }}
    />
  ),
  QueueLastSeenLoading: () => (
    <PushNotificationPromptModal
      visible
      title="Уведомление 3"
      body="Текст последнего уведомления."
      queueCurrent={3}
      queueTotal={3}
      pagerDots={{ activeSlot: 2, slotFullySeen: [true, true, true] }}
      bodyPreviewSeen
      onQueuePrev={noop}
      onQueueNext={noop}
      primaryLabel="Разрешить"
      onPrimaryPress={noop}
      secondaryLabel="Не сейчас"
      onSecondaryPress={noop}
      primaryLoading
      testIDPrefix="fixture-push-prompt-last"
      a11yCopy={{
        prevNotificationLabel: 'Предыдущее уведомление',
        nextNotificationLabel: 'Следующее уведомление',
      }}
    />
  ),
};

