import React, { memo, useCallback } from 'react';
import { SettingsFlatListScreen } from '@/components/Organisms/SettingsFlatListScreen';
import { vs } from '@/utils/scale';

import { NotificationToggleItem } from './components/NotificationToggleItem/NotificationToggleItem';
import type { NotificationsItemModel, NotificationsViewProps } from './Notifications.types';

export const NotificationsView = memo(function NotificationsView({
  screenBg,
  headerTitle,
  description,
  items,
  onPressBack,
  onToggleItem,
  bottomInset,
}: NotificationsViewProps) {
  const renderItem = useCallback(
    ({ item }: { item: NotificationsItemModel }) => <NotificationToggleItem item={item} onToggle={onToggleItem} />,
    [onToggleItem]
  );

  return (
    <SettingsFlatListScreen
      screenBg={screenBg}
      headerTitle={headerTitle}
      onPressBack={onPressBack}
      data={items}
      keyExtractor={(x) => x.id}
      renderItem={renderItem as any}
      bottomInset={bottomInset}
      description={description}
      headerTopSpacerHeight={vs(10)}
      separatorHeight={vs(3)}
    />
  );
});

