import React from 'react';

import type { ListingDetailsAskExistingChatPreview } from '../../ListingDetailsContent.types';
import { ListingDetailsAskChatPreviewPanel } from './ListingDetailsAskChatPreviewPanel';
import { ListingDetailsAskFixtureShell } from './listingDetailsAskFixtureShell';
import { askFixtureChatLabels, askFixturePreviewWithMessages } from './listingDetailsAskFixtureShared';

function MessagesFixture() {
  return (
    <ListingDetailsAskFixtureShell>
      <ListingDetailsAskChatPreviewPanel
        preview={askFixturePreviewWithMessages}
        askChatPreviewLabels={askFixtureChatLabels}
        existingChatEmptyPreview='Сообщений пока нет'
        openExistingChatLabel='Открыть чат'
        onPressOpenExistingChat={() => undefined}
      />
    </ListingDetailsAskFixtureShell>
  );
}

function LoadingFixture() {
  const preview: ListingDetailsAskExistingChatPreview = {
    chatId: 'cosmos-panel-loading',
    viewerIsSeller: false,
    lines: [],
    isLoading: true,
  };
  return (
    <ListingDetailsAskFixtureShell>
      <ListingDetailsAskChatPreviewPanel
        preview={preview}
        askChatPreviewLabels={askFixtureChatLabels}
        existingChatEmptyPreview='Сообщений пока нет'
        openExistingChatLabel='Открыть чат'
        onPressOpenExistingChat={() => undefined}
      />
    </ListingDetailsAskFixtureShell>
  );
}

function EmptyFixture() {
  const preview: ListingDetailsAskExistingChatPreview = {
    chatId: 'cosmos-panel-empty',
    viewerIsSeller: true,
    lines: [],
    isLoading: false,
  };
  return (
    <ListingDetailsAskFixtureShell>
      <ListingDetailsAskChatPreviewPanel
        preview={preview}
        askChatPreviewLabels={askFixtureChatLabels}
        existingChatEmptyPreview='Сообщений пока нет'
        openExistingChatLabel='Открыть чат'
        onPressOpenExistingChat={() => undefined}
      />
    </ListingDetailsAskFixtureShell>
  );
}

export default {
  Messages: MessagesFixture,
  Loading: LoadingFixture,
  Empty: EmptyFixture,
};
