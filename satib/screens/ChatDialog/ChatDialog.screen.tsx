import React, { memo, useCallback, useEffect, useMemo, useRef } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { AppHeader } from '@/wrapper/AppHeader';
import type { AppRestyleTheme } from '@/theme';

import { ChatDialogComposer } from './components/ChatDialogComposer';
import { ChatDialogMessagesList } from './components/ChatDialogMessagesList';
import type { ChatDialogMessageModel, ChatDialogViewProps } from './ChatDialog.types';
import { colors as colorsConstants } from '@/constants/Colors';

function createChatDialogScreenStyles(screenBg: string) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: screenBg },
    body: { flex: 1 },
  });
}

export const ChatDialogView = memo(function ChatDialogView({
  screenBg,
  title,
  copy,
  messages,
  tailMessageId,
  scrollToMessageRequest,
  onScrollToMessageRequestHandled,
  messagesSearchQuery,
  canLoadMore,
  isLoadingMore,
  onLoadMore,
  draftMessage,
  composerStatusHint,
  showComposer = true,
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
  const styles = useMemo(() => createChatDialogScreenStyles(screenBg), [screenBg]);
  const receiptTint = theme.colors.ctaSuccessBg || theme.colors.chatDialogReceiptIconTint;
  const lastHandledScrollNonce = useRef<number | null>(null);

  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scheduleScrollToEnd = useCallback(() => {
    if (scrollTimer.current) clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 500);
  }, []);

  useEffect(() => {
    if (!scrollToMessageRequest) return;
    if (lastHandledScrollNonce.current === scrollToMessageRequest.nonce) return;
    lastHandledScrollNonce.current = scrollToMessageRequest.nonce;

    const index = messages.findIndex((m) => m.id === scrollToMessageRequest.messageId);
    if (index < 0) {
      onScrollToMessageRequestHandled?.();
      return;
    }

    requestAnimationFrame(() => {
      listRef.current?.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0.35,
      });
      onScrollToMessageRequestHandled?.();
    });
  }, [scrollToMessageRequest, messages, onScrollToMessageRequestHandled]);

  useEffect(() => {
    if (!tailMessageId) return;
    scheduleScrollToEnd();
    return () => {
      if (scrollTimer.current) clearTimeout(scrollTimer.current);
    };
  }, [tailMessageId, scheduleScrollToEnd]);

  const handleInputFocus = () => scheduleScrollToEnd();

  return (
    <View style={styles.screen}>
      <AppHeader
        title={title}
        canGoBack
        onPressBack={onPressBack}
        onPressTitle={onPressTitle}
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text}
        titlePressAccessibilityLabel={titlePressAccessibilityLabel}
        titlePressTestID={titlePressTestID}
        rightActions={[
          {
            key: 'chat-menu',
            accessibilityLabel: copy.menuA11yLabel,
            icon: { ios: 'ellipsis', android: 'more_horiz', web: 'more_horiz' } as any,
            onPress: onPressMenu,
          },
        ]}
      />

      <View style={styles.body}>
        <ChatDialogMessagesList
          ref={listRef}
          messages={messages}
          copy={copy}
          messagesSearchQuery={messagesSearchQuery}
          canLoadMore={canLoadMore}
          isLoadingMore={isLoadingMore}
          onLoadMore={onLoadMore}
          receiptTint={receiptTint}
        />
        {showComposer ? (
          <ChatDialogComposer
            draftMessage={draftMessage}
            composerStatusHint={composerStatusHint}
            placeholder={copy.messagePlaceholder}
            onChangeDraftMessage={onChangeDraftMessage}
            onPressSend={onPressSend}
            attachmentActionsEnabled={attachmentActionsEnabled}
            onPressAttachImage={onPressAttachImage}
            onPressAttachFile={onPressAttachFile}
            onInputFocus={handleInputFocus}
          />
        ) : null}
      </View>
    </View>
  );
});
