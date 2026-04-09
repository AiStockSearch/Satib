import React, { memo, useCallback, useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';

import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { s, vs } from '@/utils/scale';

import type { ChatItemModel, ChatsViewProps } from './Chats.types';
import { ChatListItem } from './components/ChatListItem';
import { ChatSupportCard } from './components/ChatSupportCard';

function createChatsHubStyles(colors: AppRestyleTheme['colors'], listFooterHeight: number, screenBg: string) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: screenBg,
    },
    filterRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: s(16),
      marginTop: vs(8),
      marginBottom: vs(10),
      gap: s(8),
    },
    filterLeft: {
      flex: 1,
      minHeight: vs(42),
      borderRadius: 10,
      backgroundColor: colors.chatsHubFilterSurface,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: s(12),
    },
    filterText: {
      color: colors.chatsHubFilterText,
    },
    searchBtn: {
      width: s(42),
      height: s(42),
      borderRadius: 10,
      backgroundColor: colors.chatsHubFilterSurface,
      alignItems: 'center',
      justifyContent: 'center',
    },
    content: {
      paddingHorizontal: s(16),
      paddingBottom: vs(12),
    },
    sectionGap: {
      height: vs(8),
    },
    itemGap: {
      height: vs(6),
    },
    listFooter: { height: listFooterHeight },
  });
}

export const ChatsView = memo(function ChatsView({
  screenBg,
  title,
  filterLabel,
  supportTitle,
  supportSubtitle,
  chats,
  onPressBack,
  onPressChat,
  onPressFilter,
  onPressSearch,
  notificationUnreadCount,
  notificationsAccessibilityLabel,
  onPressNotifications,
}: ChatsViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const listFooterHeight = TAB_BAR_HEIGHT + vs(20);
  const styles = useMemo(
    () => createChatsHubStyles(theme.colors, listFooterHeight, screenBg),
    [theme.colors, listFooterHeight, screenBg],
  );
  const chromeIcon = theme.colors.chatsHubChromeIcon;

  const renderItem = useCallback(
    ({ item }: { item: ChatItemModel }) => <ChatListItem item={item} onPress={() => onPressChat(item)} />,
    [onPressChat],
  );

  const ItemSeparator = useCallback(() => <View style={styles.itemGap} />, [styles.itemGap]);

  const ListHeader = useMemo(
    () => (
      <View>
        <ChatSupportCard title={supportTitle} subtitle={supportSubtitle} />
        <View style={styles.sectionGap} />
      </View>
    ),
    [styles.sectionGap, supportSubtitle, supportTitle]
  );

  return (
    <View style={styles.screen}>
      <AppHeader
        variant='light'
        title={title}
        canGoBack
        onPressBack={onPressBack}
        rightActions={[
          {
            key: 'chats-notifications',
            testID: 'chats-notifications-button',
            accessibilityLabel: notificationsAccessibilityLabel,
            icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
            onPress: onPressNotifications,
            badge: notificationUnreadCount > 0 ? 'dot' : undefined,
          },
        ]}
      />

      <View style={styles.filterRow}>
        <Pressable accessibilityRole='button' onPress={onPressFilter} style={styles.filterLeft} testID='chats-filter'>
          <Typography variant='body' weight='regular' style={styles.filterText}>
            {filterLabel}
          </Typography>
          <SymbolView
            name={{ ios: 'chevron.down', android: 'expand_more', web: 'expand_more' }}
            size={16}
            tintColor={chromeIcon}
          />
        </Pressable>

        <Pressable accessibilityRole='button' onPress={onPressSearch} style={styles.searchBtn} testID='chats-search'>
          <SymbolView name='magnifyingglass' size={18} tintColor={chromeIcon} />
        </Pressable>
      </View>

      <FlatList
        data={chats}
        keyExtractor={(x) => x.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={ListHeader}
        ItemSeparatorComponent={ItemSeparator}
        ListFooterComponent={<View style={styles.listFooter} />}
      />
    </View>
  );
});
