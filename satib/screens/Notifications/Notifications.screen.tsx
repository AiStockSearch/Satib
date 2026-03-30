import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useMemo } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';

import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { ScreenOverlayState, type ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { AppHeader } from '@/wrapper/AppHeader';
import { NotificationFeedItem } from './components/NotificationFeedItem/NotificationFeedItem';
import type { NotificationsItemModel, NotificationsSectionModel, NotificationsViewProps } from './Notifications.types';

function buildNotificationsOverlayMode({
  isAllEmpty,
  isInitialLoading,
  isRefreshing,
}: {
  isAllEmpty: boolean;
  isInitialLoading: boolean;
  isRefreshing: boolean;
}): ScreenOverlayMode {
  if (isRefreshing) return 'refreshing';
  if (isInitialLoading) return 'initialLoading';
  if (isAllEmpty) return 'empty';
  return 'none';
}

function createNotificationsScreenStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    screen: {
      flex: 1,
    },
    chrome: {
      flex: 1,
      position: 'relative',
      overflow: 'hidden',
    },
    content: {
      paddingHorizontal: s(16),
      paddingTop: vs(10),
    },
    sectionTitle: {
      color: colors.notificationSectionLabel,
      fontSize: s(10),
      lineHeight: vs(11),
    },
    itemGap: {
      height: vs(7),
    },
    sectionGap: {
      height: vs(10),
    },
  });
}

export const NotificationsView = memo(function NotificationsView(props: NotificationsViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createNotificationsScreenStyles(theme.colors), [theme.colors]);
  const {
    sections,
    headerTitle,
    bottomInset,
    onPressBack,
    onPressNotification,
    onEndReached,
    isRefreshing,
    onRefresh,
    isInitialLoading,
    copy,
    emptyTitle = '',
    emptySubtitle = '',
    initialLoadingTitle = '',
    initialLoadingSubtitle = '',
    readAllLabel = '',
    onReadAll,
  } = props;
  const renderItem = useCallback(
    ({ item }: { item: NotificationsItemModel }) => <NotificationFeedItem item={item} onPress={onPressNotification} />,
    [onPressNotification]
  );

  const allItems = sections.flatMap((section) => section.data);
  const isAllEmpty = allItems?.length === 0;
  const unreadCount = allItems.filter((item) => item.unread).length;
  const canReadAll = unreadCount > 0 && Boolean(onReadAll);
  const effectiveReadAllLabel = readAllLabel || copy.readAllLabel;
  const overlayMode = buildNotificationsOverlayMode({
    isAllEmpty,
    isInitialLoading: Boolean(isInitialLoading),
    isRefreshing: Boolean(isRefreshing),
  });

  return (
    <View style={styles.screen}>
      <AppHeader
        title={headerTitle}
        canGoBack
        onPressBack={onPressBack}
        variant='light'
        backgroundColor={theme.colors.settingsScreenCanvas}
        rightActions={
          canReadAll
            ? [
              {
                key: 'read-all',
                accessibilityLabel: effectiveReadAllLabel,
                icon: { ios: 'checkmark.circle', android: 'done_all', web: 'done_all' } as const,
                onPress: onReadAll as () => void,
                testID: 'notifications-read-all',
              },
            ]
            : []
        }
      />
      <View style={styles.chrome}>
        <ScreenOverlayState
          mode={overlayMode}
          onRetry={onRefresh}
          copy={{
            emptyTitle,
            emptySubtitle,
            initialLoadingTitle,
            initialLoadingSubtitle,
          }}
        >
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
          />
        </ScreenOverlayState>
      </View>
    </View>
  );
});
