import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { PushNotificationPromptModal } from './PushNotificationPromptModal';

jest.mock('@/wrapper/Modal/wrapper.modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

describe('PushNotificationPromptModal', () => {
  it('hides pager when queueTotal <= 1', () => {
    const { queryByTestId } = renderWithRestyle(
      <PushNotificationPromptModal
        visible
        title="Включить уведомления?"
        body="Текст"
        queueCurrent={1}
        queueTotal={1}
        bodyPreviewSeen={false}
        onQueuePrev={() => {}}
        onQueueNext={() => {}}
        primaryLabel="Разрешить"
        onPrimaryPress={() => {}}
        secondaryLabel="Не сейчас"
        onSecondaryPress={() => {}}
        testIDPrefix="push-prompt"
        a11yCopy={{ prevNotificationLabel: 'Предыдущее', nextNotificationLabel: 'Следующее' }}
      />,
    );

    expect(queryByTestId('push-prompt-pager')).toBeNull();
  });

  it('renders pager when queueTotal > 1 and disables prev at first item', () => {
    const onPrev = jest.fn();
    const onNext = jest.fn();

    const { getByTestId } = renderWithRestyle(
      <PushNotificationPromptModal
        visible
        title="Уведомления"
        body="Текст"
        queueCurrent={1}
        queueTotal={3}
        pagerDots={{ activeSlot: 0, slotFullySeen: [false, false, false] }}
        bodyPreviewSeen={false}
        onQueuePrev={onPrev}
        onQueueNext={onNext}
        primaryLabel="Разрешить"
        onPrimaryPress={() => {}}
        secondaryLabel="Не сейчас"
        onSecondaryPress={() => {}}
        testIDPrefix="push-prompt"
        a11yCopy={{ prevNotificationLabel: 'Предыдущее', nextNotificationLabel: 'Следующее' }}
      />,
    );

    expect(getByTestId('push-prompt-pager')).toBeTruthy();

    fireEvent.press(getByTestId('push-prompt-pager-prev'));
    expect(onPrev).toHaveBeenCalledTimes(0);

    fireEvent.press(getByTestId('push-prompt-pager-next'));
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it('calls primary and secondary callbacks', () => {
    const onPrimaryPress = jest.fn();
    const onSecondaryPress = jest.fn();

    const { getByTestId } = renderWithRestyle(
      <PushNotificationPromptModal
        visible
        title="Включить уведомления?"
        body="Текст"
        queueCurrent={1}
        queueTotal={1}
        bodyPreviewSeen={false}
        onQueuePrev={() => {}}
        onQueueNext={() => {}}
        primaryLabel="Разрешить"
        onPrimaryPress={onPrimaryPress}
        secondaryLabel="Не сейчас"
        onSecondaryPress={onSecondaryPress}
        testIDPrefix="push-prompt"
        a11yCopy={{ prevNotificationLabel: 'Предыдущее', nextNotificationLabel: 'Следующее' }}
      />,
    );

    fireEvent.press(getByTestId('push-prompt-primary'));
    fireEvent.press(getByTestId('push-prompt-secondary'));

    expect(onPrimaryPress).toHaveBeenCalledTimes(1);
    expect(onSecondaryPress).toHaveBeenCalledTimes(1);
  });
});

