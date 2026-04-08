import { useCallback, useMemo, useState } from 'react';

import type { NotificationsItemModel, NotificationsSectionModel } from '../Notifications.types';

type NotificationDetails = {
  title: string;
  message: string;
  unread?: boolean;
  actionLabel?: string;
  actionUrl?: string;
};

function buildItemById(sections: NotificationsSectionModel[]): Map<string, NotificationDetails> {
  const map = new Map<string, NotificationDetails>();
  sections.forEach((s) => {
    s.data.forEach((item) => {
      map.set(item.id, {
        title: item.title,
        message: item.message,
        unread: item.unread,
        actionLabel: item.actionLabel,
        actionUrl: item.actionUrl,
      });
    });
  });
  return map;
}

export type UseNotificationsSelectionParams = {
  sections: NotificationsSectionModel[];
  markRead: (id: string) => void;
  dismiss: (id: string, onSettled?: () => void) => void;
};

export type UseNotificationsSelectionResult = {
  selected: NotificationDetails | null;
  modalVisible: boolean;
  onPressNotification: (item: Pick<NotificationsItemModel, 'id' | 'unread'>) => void;
  hideModal: () => void;
  onDismissSelected: () => void;
};

export function useNotificationsSelection({
  sections,
  markRead,
  dismiss,
}: UseNotificationsSelectionParams): UseNotificationsSelectionResult {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const itemById = useMemo(() => buildItemById(sections), [sections]);
  const selected = selectedId ? itemById.get(selectedId) ?? null : null;
  const modalVisible = Boolean(selectedId && selected);

  const onPressNotification = useCallback(
    (item: Pick<NotificationsItemModel, 'id' | 'unread'>) => {
      setSelectedId(item.id);
      if (item.unread) {
        markRead(item.id);
      }
    },
    [markRead]
  );

  const hideModal = useCallback(() => setSelectedId(null), []);

  const onDismissSelected = useCallback(() => {
    if (!selectedId) return;
    dismiss(selectedId, () => setSelectedId(null));
  }, [dismiss, selectedId]);

  return {
    selected,
    modalVisible,
    onPressNotification,
    hideModal,
    onDismissSelected,
  };
}

