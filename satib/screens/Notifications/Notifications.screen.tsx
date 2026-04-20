import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useMemo } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
import { useLingui } from '@lingui/react';

import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/metrics';
import { ScreenOverlayState, type ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { AppHeader } from '@/wrapper/AppHeader';
import { NotificationFeedListRow } from './components/NotificationFeedListRow';
import type { NotificationsItemModel, NotificationsSectionModel, NotificationsViewProps } from './Notifications.types';
import { colors as colorsConstants } from '@/constants/Colors';
function buildNotificationsOverlayMode({
  isFeedError,
  isAllEmpty,
  isInitialLoading,
  isRefreshing,
}: {
  isFeedError: boolean;
  isAllEmpty: boolean;
  isInitialLoading: boolean;
  isRefreshing: boolean;
}): ScreenOverlayMode {
  if (isRefreshing) return 'refreshing';
  if (isFeedError) return 'error';
  if (isInitialLoading) return 'initialLoading';
  if (isAllEmpty) return 'empty';
  return 'none';
}

function createNotificationsScreenStyles(params: { colors: AppRestyleTheme['colors']; contentBottomPadding: number }) {
  const { colors, contentBottomPadding } = params;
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
      paddingBottom: contentBottomPadding,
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
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const {
    sections,
    bottomInset,
    onPressBack,
    onPressNotification,
    onEndReached,
    isRefreshing,
    onRefresh,
    isInitialLoading,
    isFeedError,
    copy,
    onReadAll,
    screenBg,
  } = props;
  const styles = useMemo(
    () =>
      createNotificationsScreenStyles({
        colors: theme.colors,
        contentBottomPadding: TAB_BAR_HEIGHT + bottomInset + vs(20),
      }),
    [bottomInset, theme.colors]
  );

  const renderItem = useCallback(
    ({ item }: { item: NotificationsItemModel }) => (
      <NotificationFeedListRow item={item} onPress={onPressNotification} />
    ),
    [onPressNotification]
  );

  const renderSectionHeader = useCallback(
    ({ section }: { section: NotificationsSectionModel }) => (
      <Typography variant='caption' weight='regular' style={styles.sectionTitle}>
        {section.title}
      </Typography>
    ),
    [styles.sectionTitle]
  );

  const renderItemSeparator = useCallback(() => <View style={styles.itemGap} />, [styles.itemGap]);
  const renderSectionSeparator = useCallback(() => <View style={styles.sectionGap} />, [styles.sectionGap]);

  const allItems = sections.flatMap((section) => section.data);
  const isAllEmpty = allItems?.length === 0;
  const unreadCount = allItems.filter((item) => item.unread).length;
  const canReadAll = unreadCount > 0 && Boolean(onReadAll);
  const effectiveReadAllLabel = copy.readAllLabel;
  const overlayMode = buildNotificationsOverlayMode({
    isFeedError: Boolean(isFeedError),
    isAllEmpty,
    isInitialLoading: Boolean(isInitialLoading),
    isRefreshing: Boolean(isRefreshing),
  });

  return (
    <View style={styles.screen}>
      <AppHeader
    backgroundColor={colorsConstants.mainColor.background}
    actionGlyphTint={colorsConstants.mainColor.text} 
            title={copy.headerTitle}
        canGoBack
        onPressBack={onPressBack}
        backgroundColor={screenBg}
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
            emptyTitle: copy.emptyTitle,
            emptySubtitle: copy.emptySubtitle,
            initialLoadingTitle: copy.initialLoadingTitle,
            initialLoadingSubtitle: copy.initialLoadingSubtitle,
            errorTitle: copy.feedErrorTitle,
            errorSubtitle: copy.feedErrorSubtitle,
            emptyActionTestID: 'notifications-empty-retry',
            errorActionTestID: 'notifications-feed-error-retry',
          }}
        >
          <SectionList
            sections={sections}
            extraData={i18n.locale}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            renderSectionHeader={renderSectionHeader}
            showsVerticalScrollIndicator={false}
            stickySectionHeadersEnabled={false}
            contentContainerStyle={styles.content}
            ItemSeparatorComponent={renderItemSeparator}
            SectionSeparatorComponent={renderSectionSeparator}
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
