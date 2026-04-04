import React, { useMemo } from 'react';
import { useTheme } from '@shopify/restyle';

import { askFixtureChatLabels } from './ListingDetailsAskSection.fixture';
import { ListingDetailsAskChatPreviewRow } from './ListingDetailsAskChatPreviewRow';
import { createListingDetailsAskPreviewStyles } from './ListingDetailsAskSection.styles';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import type { AppRestyleTheme } from '@/theme';

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

function MineRow() {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createListingDetailsAskPreviewStyles(theme.colors), [theme.colors]);
  return (
    <ListingDetailsAskChatPreviewRow
      line={{
        id: '1',
        text: 'Моё сообщение',
        timeText: '12:00',
        isMine: true,
        outgoingReadByPeer: false,
        incomingUnreadForMe: false,
      }}
      roleLabel='Продавец'
      labels={askFixtureChatLabels}
      isLast
      styles={styles}
      readTint={theme.colors.chatDialogSendIconTint}
      sentTint={theme.colors.chatDialogReceiptIconTint}
    />
  );
}

function PeerRow() {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createListingDetailsAskPreviewStyles(theme.colors), [theme.colors]);
  return (
    <ListingDetailsAskChatPreviewRow
      line={{
        id: '2',
        text: 'Ответ продавца',
        timeText: '12:01',
        isMine: false,
        outgoingReadByPeer: false,
        incomingUnreadForMe: true,
      }}
      roleLabel='Продавец'
      labels={askFixtureChatLabels}
      isLast
      styles={styles}
      readTint={theme.colors.chatDialogSendIconTint}
      sentTint={theme.colors.chatDialogReceiptIconTint}
    />
  );
}

describe('ListingDetailsAskChatPreviewRow', () => {
  it('shows «Вы» for outgoing bubble', () => {
    const { getByText } = renderWithRestyle(<MineRow />);
    expect(getByText('Вы')).toBeTruthy();
    expect(getByText('Моё сообщение')).toBeTruthy();
    expect(getByText(askFixtureChatLabels.outgoingSentStatus)).toBeTruthy();
  });

  it('shows peer role and unread for incoming', () => {
    const { getByText } = renderWithRestyle(<PeerRow />);
    expect(getByText('Продавец')).toBeTruthy();
    expect(getByText('Ответ продавца')).toBeTruthy();
    expect(getByText(askFixtureChatLabels.incomingUnreadStatus)).toBeTruthy();
  });
});
