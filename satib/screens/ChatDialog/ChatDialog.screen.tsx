import React, { memo, useEffect, useMemo, useRef } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { AppHeader } from '@/wrapper/AppHeader';
import type { AppRestyleTheme } from '@/theme';

import { ChatDialogComposer } from './components/ChatDialogComposer';
import { ChatDialogMessagesList } from './components/ChatDialogMessagesList';
import type { ChatDialogMessageModel, ChatDialogViewProps } from './ChatDialog.types';

function createChatDialogScreenStyles() {
  return StyleSheet.create({
    screen: { flex: 1 },
    body: { flex: 1 },
  });
}

export const ChatDialogView = memo(function ChatDialogView({
  screenBg,
  title,
  messages,
  tailMessageId,
  messagesSearchQuery,
  canLoadMore,
  isLoadingMore,
  onLoadMore,
  draftMessage,
  onPressTitle,
  titlePressAccessibilityLabel,
  titlePressTestID,
  onPressBack,
  onPressMenu,
  onChangeDraftMessage,
  onPressSend,
  attachmentActionsEnabled = false,
  onPressAttachImage,
  onPressAttachFile,
}: ChatDialogViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const listRef = useRef<FlatList<ChatDialogMessageModel>>(null);
  const styles = useMemo(() => createChatDialogScreenStyles(), []);
  const receiptTint = theme.colors.ctaSuccessBg || theme.colors.chatDialogReceiptIconTint;

  useEffect(() => {
    if (!tailMessageId) return;
    const raf = requestAnimationFrame(() => {
      listRef.current?.scrollToEnd({ animated: true });
    });
    return () => cancelAnimationFrame(raf);
  }, [tailMessageId]);

  const handleInputFocus = () => {
    setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const refTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  React.useEffect(() => {
    if (refTimer.current) clearTimeout(refTimer.current);
    refTimer.current = setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 100);
    return () => {
      if (refTimer.current) clearTimeout(refTimer.current);
    };
  }, [messages.length]);

  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]}>
      <AppHeader
        variant='light'
        title={title}
        canGoBack
        onPressBack={onPressBack}
        onPressTitle={onPressTitle}
        titlePressAccessibilityLabel={titlePressAccessibilityLabel}
        titlePressTestID={titlePressTestID}
        rightActions={[
          {
            key: 'chat-menu',
            accessibilityLabel: 'menu',
            icon: { ios: 'ellipsis', android: 'more_horiz', web: 'more_horiz' } as any,
            onPress: onPressMenu,
          },
        ]}
      />

      <View style={styles.body}>
        <ChatDialogMessagesList
          ref={listRef}
          messages={messages}
          messagesSearchQuery={messagesSearchQuery}
          canLoadMore={canLoadMore}
          isLoadingMore={isLoadingMore}
          onLoadMore={onLoadMore}
          receiptTint={receiptTint}
        />
        <ChatDialogComposer
          draftMessage={draftMessage}
          onChangeDraftMessage={onChangeDraftMessage}
          onPressSend={onPressSend}
          attachmentActionsEnabled={attachmentActionsEnabled}
          onPressAttachImage={onPressAttachImage}
          onPressAttachFile={onPressAttachFile}
          onInputFocus={handleInputFocus}
        />
      </View>
    </View>
  );
});
