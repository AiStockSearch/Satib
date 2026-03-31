import React, { memo, useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';

import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { s, vs } from '@/utils/scale';

import type { ChatDialogMessageModel, ChatDialogViewProps } from './ChatDialog.types';

function createChatDialogStyles(colors: AppRestyleTheme['colors'], listFooterHeight: number) {
  return StyleSheet.create({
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
      backgroundColor: colors.chatDialogDayChipBg,
      justifyContent: 'center',
    },
    dayText: { color: colors.chatDialogDayChipText },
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
    otherBubble: { backgroundColor: colors.chatDialogBubbleIncoming },
    mineBubble: { backgroundColor: colors.chatDialogBubbleOutgoing },
    messageText: { color: colors.chatDialogMessageText },
    metaRow: {
      marginTop: vs(4),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: s(4),
    },
    timeText: { color: colors.chatDialogMetaTime },
    messageGap: { height: vs(8) },
    listFooter: { height: listFooterHeight },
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
      backgroundColor: colors.chatDialogInputBarBg,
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
      color: colors.chatDialogInputPlaceholder,
    },
    input: {
      flex: 1,
      color: colors.chatDialogMessageText,
      fontSize: s(14),
      lineHeight: vs(18),
      paddingVertical: 0,
      paddingHorizontal: 0,
    },
    sendBtn: {
      width: s(30),
      height: s(30),
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}

export const ChatDialogView = memo(function ChatDialogView({
  screenBg,
  title,
  messages,
  draftMessage,
  onPressBack,
  onPressMenu,
  onChangeDraftMessage,
  onPressSend,
}: ChatDialogViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const listFooterHeight = TAB_BAR_HEIGHT + vs(16);
  const styles = useMemo(
    () => createChatDialogStyles(theme.colors, listFooterHeight),
    [theme.colors, listFooterHeight],
  );

  const toolbarIcon = theme.colors.chatDialogToolbarIcon;
  const sendTint = theme.colors.chatDialogSendIconTint;
  const receiptTint = theme.colors.chatDialogReceiptIconTint;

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
        ListHeaderComponent={
          <View style={styles.dayChip}>
            <Typography variant='caption' weight='regular' style={styles.dayText}>
              Сегодня
            </Typography>
          </View>
        }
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
                  <SymbolView name={'checkmark' as any} size={12} tintColor={receiptTint} />
                ) : null}
              </View>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.messageGap} />}
        ListFooterComponent={<View style={styles.listFooter} />}
      />

      <View style={styles.inputBarWrap}>
        <View style={styles.inputBar}>
          <Pressable style={styles.iconBtn} accessibilityRole='button' testID='chat-attach-image'>
            <SymbolView name='photo' size={20} tintColor={toolbarIcon} />
          </Pressable>
          <Pressable style={styles.iconBtn} accessibilityRole='button' testID='chat-attach-file'>
            <SymbolView name='paperclip' size={18} tintColor={toolbarIcon} />
          </Pressable>
          <TextInput
            testID='chat-input'
            value={draftMessage}
            onChangeText={onChangeDraftMessage}
            placeholder='Написать сообщение...'
            placeholderTextColor={theme.colors.chatDialogInputPlaceholder}
            style={styles.input}
            multiline={false}
            returnKeyType='send'
            onSubmitEditing={onPressSend}
          />
          <Pressable style={styles.sendBtn} accessibilityRole='button' testID='chat-send' onPress={onPressSend}>
            <SymbolView name='paperplane.fill' size={18} tintColor={sendTint} />
          </Pressable>
        </View>
      </View>
    </View>
  );
});
