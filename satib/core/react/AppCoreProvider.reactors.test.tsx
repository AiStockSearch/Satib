import React, { act, useEffect, useState } from 'react';
import { Text } from 'react-native';
import { render, waitFor } from '@testing-library/react-native';

import { EventBus } from '@/core/events';
import { PUSH_NON_CHAT_CHAT_ID } from '@/core/notifications/pushNotificationConstants';
import { AppCoreProvider, useAppCore } from '@/core/react/AppCoreProvider';

function SnapshotProbe() {
  const { dataStore } = useAppCore();
  const [badge, setBadge] = useState(() => dataStore.getSnapshot().chat.unreadCountByChatId.c1 ?? 0);

  useEffect(() => {
    return dataStore.subscribe((next) => {
      setBadge(next.chat.unreadCountByChatId.c1 ?? 0);
    });
  }, [dataStore]);

  return <Text testID='chat-unread'>{String(badge)}</Text>;
}

describe('AppCoreProvider reactors', () => {
  it('push:received(chat_message) eventually dispatches chat/messageReceived', async () => {
    const eventBus = new EventBus();
    const { getByTestId } = render(
      <AppCoreProvider eventBus={eventBus}>
        <SnapshotProbe />
      </AppCoreProvider>,
    );

    act(() => {
      eventBus.emit('push:received', {
        type: 'chat_message',
        chatId: 'c1',
        eventId: 'e1',
        payload: { messageId: 'm1' },
      });
    });

    await waitFor(() => {
      expect(getByTestId('chat-unread').props.children).toBe('1');
    });
  });

  it('push:received(notification) routes to notifications:invalidate via core runtime', async () => {
    const eventBus = new EventBus();
    const handler = jest.fn();
    eventBus.on('notifications:invalidate', handler);

    render(
      <AppCoreProvider eventBus={eventBus}>
        <Text testID='probe'>ok</Text>
      </AppCoreProvider>,
    );

    act(() => {
      eventBus.emit('push:received', {
        type: 'notification',
        chatId: PUSH_NON_CHAT_CHAT_ID,
        eventId: 'n1',
      });
    });

    await waitFor(() => {
      expect(handler).toHaveBeenCalledWith(undefined);
    });
  });
});

