import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

import type { ChatDialogMessageModel } from '../../ChatDialog.types';
import { splitByQuery } from '../../chatDialogSearchHighlight';
import { createChatDialogMessageRowStyles } from './ChatDialogMessageRow.styles';

export type ChatDialogMessageRowProps = {
  item: ChatDialogMessageModel;
  searchQuery: string;
  receiptTint: string;
};

export const ChatDialogMessageRow = memo(function ChatDialogMessageRow({
  item,
  searchQuery,
  receiptTint,
}: ChatDialogMessageRowProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createChatDialogMessageRowStyles(theme.colors), [theme.colors]);
  const q = searchQuery ?? '';

  return (
    <View style={[styles.row, item.isMine ? styles.rowMine : styles.rowOther]}>
      <View style={[styles.bubble, item.isMine ? styles.mineBubble : styles.otherBubble]}>
        <Typography variant='body' weight='regular' style={styles.messageText}>
          {splitByQuery(item.text, q).map((p, idx) =>
            p.highlight ? (
              <Typography key={String(idx)} variant='body' weight='semibold' style={styles.messageHighlight}>
                {p.text}
              </Typography>
            ) : (
              <Typography key={String(idx)} variant='body' weight='regular' style={styles.messageHighlight}>
                {p.text}
              </Typography>
            )
          )}
        </Typography>
        <View style={styles.metaRow}>
          <Typography variant='caption' weight='regular' style={styles.timeText}>
            {item.timeText}
          </Typography>
          {item.isMine ? <SymbolView name={'checkmark' as any} size={10} tintColor={receiptTint} /> : null}
        </View>
      </View>
    </View>
  );
});
