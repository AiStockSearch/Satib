import React, { memo } from 'react';

import type { NotificationsItemModel } from '../../Notifications.types';
import { NotificationFeedItem } from '../NotificationFeedItem/NotificationFeedItem';

export type NotificationFeedListRowProps = {
  item: NotificationsItemModel;
  onPress?: (item: NotificationsItemModel) => void;
};

export const NotificationFeedListRow = memo(function NotificationFeedListRow({
  item,
  onPress,
}: NotificationFeedListRowProps) {
  return <NotificationFeedItem item={item} onPress={onPress} />;
});
