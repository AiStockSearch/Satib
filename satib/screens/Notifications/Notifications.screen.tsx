import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/metrics';
import { AppStateSurface } from '@/components/Molecules/AppStateSurface';
import { WrapperOverlayScreenState, type ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState/wrapper/WrapperOverlayScreenState';
import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import { s, vs } from '@/utils/scale';
import { AppHeader } from '@/wrapper/AppHeader';
import { useLingui } from '@lingui/react';
import { memo, useCallback, useMemo } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
import { NotificationFeedListRow } from './components/NotificationFeedListRow';
import type { NotificationsItemModel, NotificationsSectionModel, NotificationsViewProps } from './Notifications.types';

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

function createNotificationsScreenStyles(params: { contentBottomPadding: number }) {
  const {  contentBottomPadding } = params;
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
      color: colorsConstants.mainColor.text,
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
  } = props;
  const styles = useMemo(
    () =>
      createNotificationsScreenStyles({
        contentBottomPadding: TAB_BAR_HEIGHT + bottomInset + vs(20),
      }),
    [bottomInset]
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
        <WrapperOverlayScreenState
          mode={overlayMode}
          title={{
            initialLoading: {
              title: copy.initialLoadingTitle,
              subtitle: copy.initialLoadingSubtitle,
            },
            error: {
              title: copy.feedErrorTitle,
              subtitle: copy.feedErrorSubtitle,
            },
            empty: {
              title: copy.emptyTitle,
              subtitle: copy.emptySubtitle,
            },
          }}
          renderers={{
            error: (
              <AppStateSurface
                status='error'
                title={copy.feedErrorTitle}
                subtitle={copy.feedErrorSubtitle}
                testID='screen-overlay-error'
                retryAction={
                  onRefresh
                    ? {
                        label: 'Обновить',
                        onPress: onRefresh,
                        testID: 'notifications-feed-error-retry',
                      }
                    : undefined
                }
                illustration={null}
              />
            ),
            empty: (
              <AppStateSurface
                status='empty'
                title={copy.emptyTitle}
                subtitle={copy.emptySubtitle}
                testID='screen-overlay-empty'
                retryAction={
                  onRefresh
                    ? {
                        label: 'Обновить',
                        onPress: onRefresh,
                        testID: 'notifications-empty-retry',
                      }
                    : undefined
                }
                illustration={null}
              />
            ),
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
        </WrapperOverlayScreenState>
      </View>
    </View>
  );
});
