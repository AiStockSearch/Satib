import React, { memo } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { SymbolView } from 'expo-symbols';

import { AppHeader } from '@/wrapper/AppHeader';
import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { ChatDialogMessageModel, ChatDialogViewProps } from './ChatDialog.types';

export const ChatDialogView = memo(function ChatDialogView({
  screenBg,
  title,
  messages,
  onPressBack,
  onPressMenu,
}: ChatDialogViewProps) {
  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]}>
      <AppHeader
        title={title}
        canGoBack
        onPressBack={onPressBack}
        rightActions={[
          {
            key: 'chat-menu',
            accessibilityLabel: 'menu',
            icon: { ios: 'ellipsis', android: 'more_horiz', web: 'more_horiz' } as any,
            onPress: onPressMenu,
          },
        ]}
      />

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={<View style={styles.dayChip}><Typography variant='caption' weight='regular' style={styles.dayText}>Сегодня</Typography></View>}
        renderItem={({ item }: { item: ChatDialogMessageModel }) => (
          <View style={[styles.row, item.isMine ? styles.rowMine : styles.rowOther]}>
            <View style={[styles.bubble, item.isMine ? styles.mineBubble : styles.otherBubble]}>
              <Typography variant='body' weight='regular' style={styles.messageText}>
                {item.text}
              </Typography>
              <View style={styles.metaRow}>
                <Typography variant='caption' weight='regular' style={styles.timeText}>
                  {item.timeText}
                </Typography>
                {item.isMine ? (
                  <SymbolView
                    name={'checkmark' as any}
                    size={12}
                    tintColor='rgba(0,0,0,0.35)'
                  />
                ) : null}
              </View>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.messageGap} />}
        ListFooterComponent={<View style={{ height: TAB_BAR_HEIGHT + vs(16) }} />}
      />

      <View style={styles.inputBarWrap}>
        <View style={styles.inputBar}>
          <Pressable style={styles.iconBtn} accessibilityRole='button' testID='chat-attach-image'>
            <SymbolView name='photo' size={20} tintColor='rgba(0,0,0,0.45)' />
          </Pressable>
          <Pressable style={styles.iconBtn} accessibilityRole='button' testID='chat-attach-file'>
            <SymbolView name='paperclip' size={18} tintColor='rgba(0,0,0,0.45)' />
          </Pressable>
          <Typography variant='body' weight='regular' style={styles.placeholder} numberOfLines={1}>
            Написать сообщение...
          </Typography>
          <Pressable style={styles.sendBtn} accessibilityRole='button' testID='chat-send'>
            <SymbolView name='paperplane.fill' size={18} tintColor='#B7DFFF' />
          </Pressable>
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    paddingHorizontal: s(16),
    paddingBottom: vs(10),
  },
  dayChip: {
    alignSelf: 'center',
    marginTop: vs(16),
    marginBottom: vs(12),
    paddingHorizontal: s(14),
    minHeight: vs(24),
    borderRadius: 12,
    backgroundColor: 'rgba(167,193,211,0.7)',
    justifyContent: 'center',
  },
  dayText: { color: '#fff' },
  row: { width: '100%' },
  rowOther: { alignItems: 'flex-start' },
  rowMine: { alignItems: 'flex-end' },
  bubble: {
    maxWidth: '88%',
    borderRadius: 14,
    paddingHorizontal: s(12),
    paddingTop: vs(10),
    paddingBottom: vs(8),
  },
  otherBubble: { backgroundColor: '#fff' },
  mineBubble: { backgroundColor: '#CFE5F6' },
  messageText: { color: '#2A2A2A' },
  metaRow: {
    marginTop: vs(4),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: s(4),
  },
  timeText: { color: 'rgba(0,0,0,0.4)' },
  messageGap: { height: vs(8) },
  inputBarWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: vs(10),
    paddingHorizontal: s(12),
  },
  inputBar: {
    minHeight: vs(52),
    borderRadius: 14,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
    paddingHorizontal: s(10),
  },
  iconBtn: {
    width: s(28),
    height: s(28),
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    flex: 1,
    color: 'rgba(0,0,0,0.4)',
  },
  sendBtn: {
    width: s(30),
    height: s(30),
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

