import React, { memo, useCallback } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { SymbolView } from 'expo-symbols';

import { AppHeader } from '@/components/AppHeader';
import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { ChatItemModel, ChatsViewProps } from './Chats.types';
import { ChatListItem } from './components/ChatListItem';
import { ChatSupportCard } from './components/ChatSupportCard';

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
}: ChatsViewProps) {
  const renderItem = useCallback(
    ({ item }: { item: ChatItemModel }) => <ChatListItem item={item} onPress={() => onPressChat(item)} />,
    [onPressChat]
  );

  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]}>
      <AppHeader
        title={title}
        canGoBack
        onPressBack={onPressBack}
        rightActions={[
          {
            key: 'chats-alert',
            accessibilityLabel: 'alerts',
            icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as any,
            onPress: () => undefined,
            badge: 'dot',
          },
        ]}
      />

      <View style={styles.filterRow}>
        <Pressable accessibilityRole='button' onPress={onPressFilter} style={styles.filterLeft} testID='chats-filter'>
          <Typography variant='body' weight='regular' style={styles.filterText}>
            {filterLabel}
          </Typography>
          <SymbolView name={{ ios: 'chevron.down', android: 'expand_more', web: 'expand_more' }} size={16} tintColor='rgba(0,0,0,0.45)' />
        </Pressable>

        <Pressable accessibilityRole='button' onPress={onPressSearch} style={styles.searchBtn} testID='chats-search'>
          <SymbolView name='magnifyingglass' size={18} tintColor='rgba(0,0,0,0.45)' />
        </Pressable>
      </View>

      <FlatList
        data={chats}
        keyExtractor={(x) => x.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <ChatSupportCard title={supportTitle} subtitle={supportSubtitle} />
            <View style={styles.sectionGap} />
          </View>
        }
        ItemSeparatorComponent={() => <View style={styles.itemGap} />}
        ListFooterComponent={<View style={{ height: TAB_BAR_HEIGHT + vs(20) }} />}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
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
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: s(12),
  },
  filterText: {
    color: '#2A2A2A',
  },
  searchBtn: {
    width: s(42),
    height: s(42),
    borderRadius: 10,
    backgroundColor: '#fff',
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
});

