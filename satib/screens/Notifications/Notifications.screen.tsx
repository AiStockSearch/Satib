import React, { memo, useCallback, useMemo } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { s, vs } from '@/utils/scale';

import { NotificationFeedItem } from './components/NotificationFeedItem/NotificationFeedItem';
import type { NotificationsItemModel, NotificationsSectionModel, NotificationsViewProps } from './Notifications.types';

function createNotificationsScreenStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    screen: {
      flex: 1,
    },
    content: {
      paddingHorizontal: s(16),
      paddingTop: vs(10),
    },
    sectionTitle: {
      color: colors.notificationSectionLabel,
      fontSize: s(14),
      lineHeight: vs(14),
    },
    itemGap: {
      height: vs(7),
    },
    sectionGap: {
      height: vs(10),
    },
  });
}

export const NotificationsView = memo(function NotificationsView({
  screenBg,
  headerTitle,
  sections,
  onPressBack,
  bottomInset,
  onPressNotification,
  onEndReached,
  isRefreshing,
  onRefresh,
  emptyTitle,
  readAllLabel,
  onReadAll,
}: NotificationsViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createNotificationsScreenStyles(theme.colors), [theme.colors]);

  const renderItem = useCallback(
    ({ item }: { item: NotificationsItemModel }) => <NotificationFeedItem item={item} onPress={onPressNotification} />,
    [onPressNotification]
  );

  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]}>
      <AppHeader
        title={headerTitle}
        canGoBack
        onPressBack={onPressBack}
        variant='listing'
        rightActions={
          onReadAll && readAllLabel
            ? [
                {
                  key: 'read-all',
                  accessibilityLabel: readAllLabel,
                  icon: { ios: 'checkmark.circle', android: 'done_all', web: 'done_all' } as const,
                  onPress: onReadAll,
                  testID: 'notifications-read-all',
                },
              ]
            : []
        }
      />
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={({ section }: { section: NotificationsSectionModel }) => (
          <Typography variant='caption' weight='regular' style={styles.sectionTitle}>
            {section.title}
          </Typography>
        )}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={[styles.content, { paddingBottom: TAB_BAR_HEIGHT + bottomInset + vs(20) }]}
        ItemSeparatorComponent={() => <View style={styles.itemGap} />}
        SectionSeparatorComponent={() => <View style={styles.sectionGap} />}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.4}
        refreshing={Boolean(isRefreshing)}
        onRefresh={onRefresh}
        ListEmptyComponent={
          emptyTitle ? (
            <Typography variant='body' weight='regular' style={styles.sectionTitle}>
              {emptyTitle}
            </Typography>
          ) : null
        }
      />
    </View>
  );
});
