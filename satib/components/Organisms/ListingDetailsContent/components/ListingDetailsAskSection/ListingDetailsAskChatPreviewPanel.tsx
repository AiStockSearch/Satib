import React, { memo, useMemo } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

import type {
  ListingAskChatPreviewLabels,
  ListingDetailsAskExistingChatPreview,
} from '../../ListingDetailsContent.types';
import { ListingDetailsAskChatPreviewRow } from './ListingDetailsAskChatPreviewRow';
import { createListingDetailsAskPreviewStyles } from './ListingDetailsAskSection.styles';

type Props = {
  preview: ListingDetailsAskExistingChatPreview;
  askChatPreviewLabels: ListingAskChatPreviewLabels;
  existingChatEmptyPreview: string;
  openExistingChatLabel: string;
  onPressOpenExistingChat: () => void;
};

export const ListingDetailsAskChatPreviewPanel = memo(function ListingDetailsAskChatPreviewPanel({
  preview,
  askChatPreviewLabels,
  existingChatEmptyPreview,
  openExistingChatLabel,
  onPressOpenExistingChat,
}: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createListingDetailsAskPreviewStyles(theme.colors), [theme.colors]);

  const lines = preview.lines ?? [];
  const showLoader = Boolean(preview.isLoading) && lines.length === 0;
  const peerShortLabel = preview.viewerIsSeller
    ? askChatPreviewLabels.buyerShortLabel
    : askChatPreviewLabels.sellerShortLabel;

  return (
    <View style={styles.previewCard}>
      {showLoader ? (
        <View style={styles.previewLoaderWrap}>
          <ActivityIndicator color={theme.colors.listingDetailsTextSecondary} />
        </View>
      ) : lines.length === 0 ? (
        <Typography style={styles.previewEmpty}>{existingChatEmptyPreview}</Typography>
      ) : (
        lines.map((line, index) => (
          <ListingDetailsAskChatPreviewRow
            key={line.id}
            line={line}
            roleLabel={peerShortLabel}
            labels={askChatPreviewLabels}
            isLast={index === lines.length - 1}
            styles={styles}
            readTint={theme.colors.chatDialogSendIconTint}
            sentTint={theme.colors.chatDialogReceiptIconTint}
          />
        ))
      )}
      <Pressable
        accessibilityRole='button'
        accessibilityLabel={openExistingChatLabel}
        testID='listing-ask-existing-chat-open'
        style={({ pressed }) => [styles.openChatCtaPressable, pressed && styles.previewCtaPressed]}
        onPress={onPressOpenExistingChat}
      >
        <Typography weight='semibold' style={styles.openChatCtaText}>
          {openExistingChatLabel}
        </Typography>
      </Pressable>
    </View>
  );
});
