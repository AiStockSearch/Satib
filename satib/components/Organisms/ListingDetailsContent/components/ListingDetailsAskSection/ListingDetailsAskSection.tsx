import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

import type {
  AskSellerSubmitOptions,
  ListingAskChatPreviewLabels,
  ListingDetailsAskExistingChatPreview,
} from '../../ListingDetailsContent.types';
import { useListingDetailsSharedStyles } from '../useListingDetailsSharedStyles';
import { ListingDetailsAskChatPreviewPanel } from './ListingDetailsAskChatPreviewPanel';
import { ListingDetailsAskCompose } from './ListingDetailsAskCompose';
import { ListingDetailsAskSectionFooter } from './ListingDetailsAskSectionFooter';
import { createListingDetailsAskSectionStyles } from './ListingDetailsAskSection.styles';

type Props = {
  questionTitle: string;
  existingChatSectionTitle: string;
  openExistingChatLabel: string;
  existingChatPreview: ListingDetailsAskExistingChatPreview | null;
  onPressOpenExistingChat: () => void;
  askChatPreviewLabels: ListingAskChatPreviewLabels;
  inputPlaceholder: string;
  existingChatEmptyPreview: string;
  leaveReviewLabel: string;
  quickQuestions: string[];
  onSubmitQuestion: (message: string, options?: AskSellerSubmitOptions) => void | Promise<void>;
  listingMetaLine: string;
  onPressLeaveReview: () => void;
};

export const ListingDetailsAskSection = memo(function ListingDetailsAskSection({
  questionTitle,
  existingChatSectionTitle,
  openExistingChatLabel,
  existingChatPreview,
  onPressOpenExistingChat,
  askChatPreviewLabels,
  inputPlaceholder,
  existingChatEmptyPreview,
  leaveReviewLabel,
  quickQuestions,
  onSubmitQuestion,
  listingMetaLine,
  onPressLeaveReview,
}: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const shared = useListingDetailsSharedStyles();
  const sectionStyles = useMemo(() => createListingDetailsAskSectionStyles(theme.colors), [theme.colors]);

  const footer = (
    <ListingDetailsAskSectionFooter
      listingMetaLine={listingMetaLine}
      leaveReviewLabel={leaveReviewLabel}
      onPressLeaveReview={onPressLeaveReview}
    />
  );

  if (existingChatPreview?.lines?.length && existingChatPreview.lines.length > 0 && existingChatPreview.chatId) {
    return (
      <View style={shared.section}>
        <Typography weight='bold' style={sectionStyles.sectionTitle}>{existingChatSectionTitle}</Typography>
        <ListingDetailsAskChatPreviewPanel
          preview={existingChatPreview}
          askChatPreviewLabels={askChatPreviewLabels}
          existingChatEmptyPreview={existingChatEmptyPreview}
          openExistingChatLabel={openExistingChatLabel}
          onPressOpenExistingChat={onPressOpenExistingChat}
        />
        {footer}
      </View>
    );
  }

  return (
    <View style={shared.section}>
      <ListingDetailsAskCompose
        questionTitle={questionTitle}
        sectionTitleStyle={sectionStyles.sectionTitle}
        inputPlaceholder={inputPlaceholder}
        quickQuestions={quickQuestions}
        onSubmitQuestion={onSubmitQuestion}
      />
      {footer}
    </View>
  );
});
