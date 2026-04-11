import React, { forwardRef, memo, useCallback, useMemo, useRef } from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

import type { ChatDialogCopy, ChatDialogMessageModel } from '../../ChatDialog.types';
import { ChatDialogMessageRow } from '../ChatDialogMessageRow';
import { createChatDialogMessagesListStyles } from './ChatDialogMessagesList.styles';

export type ChatDialogMessagesListProps = {
  messages: ChatDialogMessageModel[];
  copy: Pick<ChatDialogCopy, 'loadMore' | 'loadMoreLoading' | 'dayChipToday'>;
  messagesSearchQuery?: string;
  canLoadMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => void;
  receiptTint: string;
};

function ChatDialogListHeader({
  copy,
  canLoadMore,
  isLoadingMore,
  onLoadMore,
  styles,
}: {
  copy: Pick<ChatDialogCopy, 'loadMore' | 'loadMoreLoading' | 'dayChipToday'>;
  canLoadMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => void;
  styles: ReturnType<typeof createChatDialogMessagesListStyles>;
}) {
  return (
    <View>
      {canLoadMore ? (
        <Pressable
          accessibilityRole='button'
          onPress={onLoadMore}
          style={styles.loadMoreWrap}
          testID='chat-load-more'
          disabled={Boolean(isLoadingMore)}
        >
          <Typography variant='caption' weight='regular' style={styles.loadMoreText}>
            {isLoadingMore ? copy.loadMoreLoading : copy.loadMore}
          </Typography>
        </Pressable>
      ) : null}
      <View style={styles.dayChip}>
        <Typography variant='caption' weight='regular' style={styles.dayText}>
          {copy.dayChipToday}
        </Typography>
      </View>
    </View>
  );
}

export const ChatDialogMessagesList = memo(
  forwardRef<FlatList<ChatDialogMessageModel>, ChatDialogMessagesListProps>(function ChatDialogMessagesList(
    { messages, copy, messagesSearchQuery, canLoadMore, isLoadingMore, onLoadMore, receiptTint },
    ref
  ) {
    const { i18n } = useLingui();
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createChatDialogMessagesListStyles(theme.colors), [theme.colors]);
    const q = messagesSearchQuery ?? '';
    const flatRef = useRef<FlatList<ChatDialogMessageModel> | null>(null);

    const setListRef = useCallback(
      (node: FlatList<ChatDialogMessageModel> | null) => {
        flatRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref != null) {
          (ref as React.MutableRefObject<FlatList<ChatDialogMessageModel> | null>).current = node;
        }
      },
      [ref]
    );

    const onScrollToIndexFailed = useCallback((info: { index: number; averageItemLength: number }) => {
      const offset = Math.max(0, info.averageItemLength * info.index);
      setTimeout(() => {
        flatRef.current?.scrollToOffset({ offset, animated: true });
      }, 120);
    }, []);

    const renderItem = useCallback(
      ({ item }: { item: ChatDialogMessageModel }) => (
        <ChatDialogMessageRow item={item} searchQuery={q} receiptTint={receiptTint} />
      ),
      [q, receiptTint]
    );

    const ListHeader = useMemo(
      () => (
        <ChatDialogListHeader
          copy={copy}
          canLoadMore={canLoadMore}
          isLoadingMore={isLoadingMore}
          onLoadMore={onLoadMore}
          styles={styles}
        />
      ),
      [copy, canLoadMore, isLoadingMore, onLoadMore, styles]
    );

    const ItemSeparator = useCallback(() => <View style={styles.messageGap} />, [styles.messageGap]);

    return (
      <FlatList
        ref={setListRef}
        style={styles.list}
        data={messages}
        extraData={i18n.locale}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps='handled'
        contentContainerStyle={styles.content}
        ListHeaderComponent={ListHeader}
        renderItem={renderItem}
        ItemSeparatorComponent={ItemSeparator}
        onScrollToIndexFailed={onScrollToIndexFailed}
      />
    );
  })
);
