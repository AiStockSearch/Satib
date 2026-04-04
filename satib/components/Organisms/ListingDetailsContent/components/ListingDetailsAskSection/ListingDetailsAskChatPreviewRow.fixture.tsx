import React, { useMemo } from 'react';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import { ListingDetailsAskChatPreviewRow } from './ListingDetailsAskChatPreviewRow';
import { ListingDetailsAskFixtureShell } from './listingDetailsAskFixtureShell';
import { askFixtureChatLabels } from './listingDetailsAskFixtureShared';
import { createListingDetailsAskPreviewStyles } from './ListingDetailsAskSection.styles';

function MineReadFixture() {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createListingDetailsAskPreviewStyles(theme.colors), [theme.colors]);
  return (
    <ListingDetailsAskFixtureShell>
      <ListingDetailsAskChatPreviewRow
        line={{
          id: 'r1',
          text: 'Здравствуйте! Актуально?',
          timeText: '18:29',
          isMine: true,
          outgoingReadByPeer: true,
          incomingUnreadForMe: false,
        }}
        roleLabel='Продавец'
        labels={askFixtureChatLabels}
        isLast={true}
        styles={styles}
        readTint={theme.colors.chatDialogSendIconTint}
        sentTint={theme.colors.chatDialogReceiptIconTint}
      />
    </ListingDetailsAskFixtureShell>
  );
}

function MineSentFixture() {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createListingDetailsAskPreviewStyles(theme.colors), [theme.colors]);
  return (
    <ListingDetailsAskFixtureShell>
      <ListingDetailsAskChatPreviewRow
        line={{
          id: 'r2',
          text: 'Где можно посмотреть?',
          timeText: '17:32',
          isMine: true,
          outgoingReadByPeer: false,
          incomingUnreadForMe: false,
        }}
        roleLabel='Продавец'
        labels={askFixtureChatLabels}
        isLast={true}
        styles={styles}
        readTint={theme.colors.chatDialogSendIconTint}
        sentTint={theme.colors.chatDialogReceiptIconTint}
      />
    </ListingDetailsAskFixtureShell>
  );
}

function PeerUnreadFixture() {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createListingDetailsAskPreviewStyles(theme.colors), [theme.colors]);
  return (
    <ListingDetailsAskFixtureShell>
      <ListingDetailsAskChatPreviewRow
        line={{
          id: 'r3',
          text: 'Можно завтра в 12:00',
          timeText: '09:10',
          isMine: false,
          outgoingReadByPeer: false,
          incomingUnreadForMe: true,
        }}
        roleLabel='Продавец'
        labels={askFixtureChatLabels}
        isLast={true}
        styles={styles}
        readTint={theme.colors.chatDialogSendIconTint}
        sentTint={theme.colors.chatDialogReceiptIconTint}
      />
    </ListingDetailsAskFixtureShell>
  );
}

export default {
  MineRead: MineReadFixture,
  MineSent: MineSentFixture,
  PeerUnread: PeerUnreadFixture,
};
