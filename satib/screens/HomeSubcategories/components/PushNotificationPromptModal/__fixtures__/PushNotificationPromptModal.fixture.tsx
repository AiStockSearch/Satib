/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { PushNotificationPromptModal } from '../PushNotificationPromptModal';

const noop = () => undefined;

export default {
  SingleInQueue: () => (
    <PushNotificationPromptModal
      visible
      title='Включить уведомления?'
      body='Мы пришлём напоминание о статусе заказа.'
      queueCurrent={1}
      queueTotal={1}
      bodyPreviewSeen={false}
      onQueuePrev={noop}
      onQueueNext={noop}
      primaryLabel='Разрешить'
      onPrimaryPress={noop}
      secondaryLabel='Не сейчас'
      onSecondaryPress={noop}
      testIDPrefix='cosmos-push-prompt'
      a11yCopy={{
        prevNotificationLabel: 'Предыдущее уведомление',
        nextNotificationLabel: 'Следующее уведомление',
      }}
    />
  ),
};

