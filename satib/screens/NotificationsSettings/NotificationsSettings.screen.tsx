import React, { memo, useCallback } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { Typography } from '@/components/Typography';
import { AppHeader } from '@/wrapper/AppHeader';
import { s, vs } from '@/utils/scale';
import {
  NotificationToggleItem,
  type NotificationToggleItemModel,
} from '@/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem';

import type { NotificationsSettingsViewProps } from './NotificationsSettings.types';

export const NotificationsSettingsView = memo(function NotificationsSettingsView({
  screenBg,
  headerTitle,
  description,
  items,
  bottomInset,
  onPressBack,
  onToggle,
}: NotificationsSettingsViewProps) {
  const renderItem = useCallback(
    ({ item }: { item: NotificationToggleItemModel }) => <NotificationToggleItem item={item} onToggle={onToggle} />,
    [onToggle]
  );

  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]}>
      <AppHeader title={headerTitle} canGoBack onPressBack={onPressBack} variant='listing' />
      <Typography  weight='light' style={styles.description}>
        {description}
      </Typography>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: TAB_BAR_HEIGHT + bottomInset + vs(20) }]}
        ItemSeparatorComponent={() => <View style={styles.itemGap} />}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  description: {
    color: 'rgba(0,0,0,0.65)',
    fontSize: s(14),
    lineHeight: vs(16),
    marginBottom: vs(16),
    marginHorizontal: s(16),
  },
  content: {
    paddingHorizontal: s(16),
  },
  itemGap: {
    height: vs(4),
  },
});

