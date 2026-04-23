import { SymbolView } from 'expo-symbols';
import { memo } from 'react';
import { View } from 'react-native';

import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import type { ChatDialogMessageModel } from '../../ChatDialog.types';
import { splitByQuery } from '../../chatDialogSearchHighlight';
import { createChatDialogMessageRowStyles } from './ChatDialogMessageRow.styles';

export type ChatDialogMessageRowProps = {
  item: ChatDialogMessageModel;
  searchQuery: string;
};

export const ChatDialogMessageRow = memo(function ChatDialogMessageRow({
  item,
  searchQuery,
}: ChatDialogMessageRowProps) {
  const styles = createChatDialogMessageRowStyles()
  const q = searchQuery ?? '';

  return (
    <View
      style={[styles.row, item.isMine ? styles.rowMine : styles.rowOther]}>
      <View style={[styles.bubble, item.isMine ? styles.mineBubble : styles.otherBubble]}>
        <Typography weight='medium' style={[styles.messageText, {
          textAlign: item.isMine ? 'right' : 'left',

        }]}>
          {splitByQuery(item.text, q).map((p, idx) =>
            p.highlight ? (
              <Typography key={String(idx)}  weight='semibold' style={styles.messageHighlight}>
                {p.text}
              </Typography>
            ) : (
              <Typography key={String(idx)}  weight='medium' style={styles.messageHighlight}>
                {p.text}
              </Typography>
            )
          )}
        </Typography>
        <View style={styles.metaRow}>
          <Typography  weight='light' style={styles.timeText}>
            {item.timeText}
          </Typography>
          {item.isMine ? <SymbolView name={'checkmark' as any} size={14} tintColor={colorsConstants.badge.backgroundColor} /> : null}
        </View>
      </View>
    </View>
  );
});
