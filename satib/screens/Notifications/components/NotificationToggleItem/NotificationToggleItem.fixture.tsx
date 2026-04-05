/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { NotificationToggleItem } from './NotificationToggleItem';

const baseItem = {
  id: 'push-1',
  title: 'Push-уведомления',
  subtitle: 'О новых сообщениях и сделках',
  enabled: true,
};

export default {
  On: () => <NotificationToggleItem item={baseItem} onToggle={() => undefined} />,
  Off: () => (
    <NotificationToggleItem item={{ ...baseItem, id: 'push-2', enabled: false }} onToggle={() => undefined} />
  ),
  SwitchDisabled: () => (
    <NotificationToggleItem
      item={{ ...baseItem, id: 'push-3', switchDisabled: true }}
      onToggle={() => undefined}
    />
  ),
};
