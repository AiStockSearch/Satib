import React, { useMemo } from 'react';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import type { ListingDetailsAskExistingChatPreview } from '../../ListingDetailsContent.types';
import { ListingDetailsAskChatPreviewPanel } from './ListingDetailsAskChatPreviewPanel';
import { ListingDetailsAskCompose } from './ListingDetailsAskCompose';
import { ListingDetailsAskSection } from './ListingDetailsAskSection';
import { ListingDetailsAskSectionFooter } from './ListingDetailsAskSectionFooter';
import { createListingDetailsAskSectionStyles } from './ListingDetailsAskSection.styles';
import { ListingDetailsAskFixtureShell } from './listingDetailsAskFixtureShell';
import { askFixtureChatLabels, askFixturePreviewWithMessages } from './listingDetailsAskFixtureShared';

export { askFixtureChatLabels, askFixturePreviewWithMessages } from './listingDetailsAskFixtureShared';

function ThemeShell({ children }: { children: React.ReactNode }) {
  return <ListingDetailsAskFixtureShell>{children}</ListingDetailsAskFixtureShell>;
}

function ComposeFixture() {
  const theme = useTheme<AppRestyleTheme>();
  const sectionStyles = useMemo(() => createListingDetailsAskSectionStyles(theme.colors), [theme.colors]);
  return (
    <ThemeShell>
      <ListingDetailsAskCompose
        questionTitle='Спросите у продавца'
        sectionTitleStyle={sectionStyles.sectionTitle}
        inputPlaceholder='Здравствуйте!'
        quickQuestions={['Актуально?', 'Можно скидку?']}
        onSubmitQuestion={() => undefined}
      />
    </ThemeShell>
  );
}

function PreviewMessagesFixture() {
  return (
    <ThemeShell>
      <ListingDetailsAskChatPreviewPanel
        preview={askFixturePreviewWithMessages}
        askChatPreviewLabels={askFixtureChatLabels}
        existingChatEmptyPreview='Сообщений пока нет'
        openExistingChatLabel='Открыть чат'
        onPressOpenExistingChat={() => undefined}
      />
    </ThemeShell>
  );
}

function PreviewLoadingFixture() {
  const preview: ListingDetailsAskExistingChatPreview = {
    chatId: 'cosmos-chat-loading',
    viewerIsSeller: false,
    lines: [],
    isLoading: true,
  };
  return (
    <ThemeShell>
      <ListingDetailsAskChatPreviewPanel
        preview={preview}
        askChatPreviewLabels={askFixtureChatLabels}
        existingChatEmptyPreview='Сообщений пока нет'
        openExistingChatLabel='Открыть чат'
        onPressOpenExistingChat={() => undefined}
      />
    </ThemeShell>
  );
}

function PreviewEmptyFixture() {
  const preview: ListingDetailsAskExistingChatPreview = {
    chatId: 'cosmos-chat-empty',
    viewerIsSeller: true,
    lines: [],
    isLoading: false,
  };
  return (
    <ThemeShell>
      <ListingDetailsAskChatPreviewPanel
        preview={preview}
        askChatPreviewLabels={askFixtureChatLabels}
        existingChatEmptyPreview='Сообщений пока нет'
        openExistingChatLabel='Открыть чат'
        onPressOpenExistingChat={() => undefined}
      />
    </ThemeShell>
  );
}

function FooterFixture() {
  return (
    <ThemeShell>
      <ListingDetailsAskSectionFooter
        listingMetaLine='№ 123 • сегодня • 10 просмотров'
        leaveReviewLabel='Оставить отзыв'
        onPressLeaveReview={() => undefined}
      />
    </ThemeShell>
  );
}

function FullSectionComposeFixture() {
  return (
    <ThemeShell>
      <ListingDetailsAskSection
        questionTitle='Спросите у продавца'
        existingChatSectionTitle='Переписка с продавцом'
        openExistingChatLabel='Открыть чат'
        existingChatPreview={null}
        onPressOpenExistingChat={() => undefined}
        askChatPreviewLabels={askFixtureChatLabels}
        inputPlaceholder='Здравствуйте!'
        existingChatEmptyPreview='Сообщений пока нет'
        leaveReviewLabel='Оставить отзыв'
        quickQuestions={['Актуально?', 'Торг?']}
        onSubmitQuestion={() => undefined}
        listingMetaLine='№ 1 • мета'
        onPressLeaveReview={() => undefined}
      />
    </ThemeShell>
  );
}

function FullSectionPreviewFixture() {
  return (
    <ThemeShell>
      <ListingDetailsAskSection
        questionTitle='Спросите у продавца'
        existingChatSectionTitle='Переписка с продавцом'
        openExistingChatLabel='Открыть чат'
        existingChatPreview={askFixturePreviewWithMessages}
        onPressOpenExistingChat={() => undefined}
        askChatPreviewLabels={askFixtureChatLabels}
        inputPlaceholder='Здравствуйте!'
        existingChatEmptyPreview='Сообщений пока нет'
        leaveReviewLabel='Оставить отзыв'
        quickQuestions={[]}
        onSubmitQuestion={() => undefined}
        listingMetaLine='№ 1 • мета'
        onPressLeaveReview={() => undefined}
      />
    </ThemeShell>
  );
}

export default {
  Compose: ComposeFixture,
  PreviewMessages: PreviewMessagesFixture,
  PreviewLoading: PreviewLoadingFixture,
  PreviewEmpty: PreviewEmptyFixture,
  Footer: FooterFixture,
  FullSectionCompose: FullSectionComposeFixture,
  FullSectionPreview: FullSectionPreviewFixture,
};
