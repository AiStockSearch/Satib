import React, { memo } from 'react';
import { View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';

import type { ListingAskChatPreviewLabels, ListingDetailsAskChatPreviewLine } from '../../ListingDetailsContent.types';
import type { ListingDetailsAskPreviewStyles } from './ListingDetailsAskSection.styles';

type Props = {
  line: ListingDetailsAskChatPreviewLine;
  roleLabel: string;
  labels: ListingAskChatPreviewLabels;
  isLast: boolean;
  styles: ListingDetailsAskPreviewStyles;
  readTint: string;
  sentTint: string;
};

export const ListingDetailsAskChatPreviewRow = memo(function ListingDetailsAskChatPreviewRow({
  line,
  roleLabel,
  labels,
  isLast,
  styles,
  readTint,
  sentTint,
}: Props) {
  return (
    <View style={isLast ? styles.previewMsgBlockLast : styles.previewMsgBlock}>
      <View style={[styles.previewRowOuter, line.isMine ? styles.previewRowMine : styles.previewRowPeer]}>
        <Typography variant='caption' style={styles.previewRoleLabel}>
          {line.isMine ? labels.youShortLabel : roleLabel}
        </Typography>
        <View style={[styles.previewBubble, line.isMine ? styles.previewBubbleMine : styles.previewBubblePeer]}>
          <Typography
            variant='body'
            weight='regular'
            style={line.isMine ? styles.previewBubbleTextMine : styles.previewBubbleTextPeer}
          >
            {line.text}
          </Typography>
          <View
            style={[styles.previewMetaRow, line.isMine ? styles.previewMetaRowMine : styles.previewMetaRowPeer]}
          >
            {line.timeText ? (
              <Typography variant='caption' weight='regular' style={styles.previewTimeInBubble}>
                {line.timeText}
              </Typography>
            ) : null}
            {line.isMine ? (
              <>
                <SymbolView
                  name={(line.outgoingReadByPeer ? 'checkmark.circle.fill' : 'checkmark') as any}
                  size={11}
                  tintColor={line.outgoingReadByPeer ? readTint : sentTint}
                />
                <Typography
                  variant='caption'
                  weight='regular'
                  style={line.outgoingReadByPeer ? styles.previewStatusRead : styles.previewStatusSent}
                >
                  {line.outgoingReadByPeer ? labels.outgoingReadStatus : labels.outgoingSentStatus}
                </Typography>
              </>
            ) : (
              <Typography
                variant='caption'
                weight='regular'
                style={line.incomingUnreadForMe ? styles.previewStatusUnread : styles.previewStatusReadIn}
              >
                {line.incomingUnreadForMe ? labels.incomingUnreadStatus : labels.incomingReadStatus}
              </Typography>
            )}
          </View>
        </View>
      </View>
    </View>
  );
});
