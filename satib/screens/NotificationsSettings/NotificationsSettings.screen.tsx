import React, { memo, useCallback, useMemo } from 'react';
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
  descriptionColor,
  headerTitle,
  description,
  items,
  bottomInset,
  onPressBack,
  onToggle,
}: NotificationsSettingsViewProps) {
  const themedStyles = useMemo(
    () =>
      StyleSheet.create({
        description: {
          color: descriptionColor,
        },
      }),
    [descriptionColor]
  );

  const renderItem = useCallback(
    ({ item }: { item: NotificationToggleItemModel }) => <NotificationToggleItem item={item} onToggle={onToggle} />,
    [onToggle]
  );

  return (
    <View style={styles.screen}>
      <AppHeader 
      variant='light'
      title={headerTitle} canGoBack onPressBack={onPressBack} />
      <Typography weight='light' style={[styles.description, themedStyles.description]}>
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

