/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { NotificationFeedItemVisual } from '../NotificationFeedItemVisual';

const iconOnly = {
  id: 'cosmos-n1',
  title: 'Заголовок',
  message: 'Текст',
  time: '12:00',
  iconName: 'bell.fill' as never,
  iconColor: '#333333',
  iconBackground: '#E8E8E8',
};

const withBadge = {
  ...iconOnly,
  id: 'cosmos-n2',
  iconBadgeName: 'checkmark' as never,
  unread: true,
};

export default {
  IconOnly: () => <NotificationFeedItemVisual item={iconOnly} />,
  WithBadgeUnread: () => <NotificationFeedItemVisual item={withBadge} />,
};

