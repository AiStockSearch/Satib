import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

export function createListingDetailsAskSectionStyles(theme: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    sectionTitle: { fontSize: s(16), lineHeight: vs(16), color: colorsConstants.mainColor.text },
    listingMeta: {
      marginTop: vs(16),
      color: colorsConstants.footerLink.text,
      fontSize: 12,
      lineHeight: vs(14),
    },
    leaveReviewButton: {
      marginTop: vs(12),
      minHeight: vs(38),
      borderRadius: s(12),
      backgroundColor: colorsConstants.footerLink.background,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colorsConstants.footerLink.text,
      alignItems: 'center',
      justifyContent: 'center',
    },
    leaveReviewButtonPressed: { opacity: 0.92 },
    leaveReviewContent: { flexDirection: 'row', alignItems: 'center', gap: s(8) },
    leaveReviewLabel: { color: colorsConstants.mainColor.text, fontSize: vs(14)  },
  });
}

export function createListingDetailsAskComposeStyles(theme: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    askInputWrap: {
      marginTop: vs(10),
      borderRadius: s(12),
      backgroundColor: colorsConstants.footerLink.background,
      minHeight: vs(120),
      flexDirection: 'row',
      alignItems: 'flex-start',
      paddingHorizontal: s(12),
      paddingTop: vs(12),
      paddingBottom: vs(12),
    },
    askInput: { flex: 1, fontSize: 16, color: colorsConstants.mainColor.text },
    sendButton: { width: s(30), alignItems: 'center', justifyContent: 'center', marginTop: vs(2) },
    sendButtonDisabled: { opacity: 0.6 },
    quickQuestionsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: s(4), marginTop: vs(10) },
    quickQuestionChip: {
      backgroundColor: colorsConstants.footerLink.background,
      borderRadius: s(6),
      paddingHorizontal: s(10),
      paddingVertical: vs(6),
    },
    quickQuestionChipPressed: { opacity: 0.88 },
    quickQuestionText: { color: colorsConstants.mainColor.text, fontSize: 14,letterSpacing:0.24, lineHeight: vs(16) },
  });
}

export function createListingDetailsAskPreviewStyles(theme: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    previewCard: {
      marginTop: vs(10),
      borderRadius: s(12),
      backgroundColor: theme.listingDetailsInputSurface,
      paddingHorizontal: s(10),
      paddingVertical: vs(12),
      minHeight: vs(100),
    },
    previewCtaPressed: { opacity: 0.88 },
    previewMsgBlock: { width: '100%' as const, marginBottom: vs(10) },
    previewMsgBlockLast: { marginBottom: vs(4) },
    previewRowOuter: { width: '100%' as const, maxWidth: '100%' as const },
    previewRowMine: { alignItems: 'flex-end' as const },
    previewRowPeer: { alignItems: 'flex-start' as const },
    previewRoleLabel: {
      fontSize: 11,
      color: theme.listingDetailsTextMeta,
      marginBottom: vs(4),
    },
    previewBubble: {
      maxWidth: '88%' as const,
      borderRadius: s(12),
      paddingHorizontal: s(10),
      paddingTop: vs(8),
      paddingBottom: vs(6),
    },
    previewBubbleMine: { backgroundColor: theme.chatDialogBubbleOutgoing },
    previewBubblePeer: { backgroundColor: theme.chatDialogBubbleIncoming },
    previewBubbleTextMine: {
      fontSize: 14,
      color: theme.chatDialogOutgoingOnInfoWashText,
      lineHeight: vs(18),
    },
    previewBubbleTextPeer: {
      fontSize: 14,
      color: theme.chatDialogMessageText,
      lineHeight: vs(18),
    },
    previewMetaRow: {
      marginTop: vs(4),
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: s(4),
    },
    previewMetaRowMine: { justifyContent: 'flex-end' as const },
    previewMetaRowPeer: { justifyContent: 'flex-start' as const },
    previewTimeInBubble: { fontSize: 11, color: theme.chatDialogMetaTime },
    previewStatusRead: { fontSize: 11, color: theme.chatDialogSendIconTint },
    previewStatusSent: { fontSize: 11, color: theme.chatDialogReceiptIconTint },
    previewStatusUnread: { fontSize: 11, color: theme.errorPrimary, fontWeight: '600' },
    previewStatusReadIn: { fontSize: 11, color: theme.listingDetailsTextMeta },
    previewLoaderWrap: { flex: 1, minHeight: vs(80), alignItems: 'center', justifyContent: 'center' },
    previewEmpty: { fontSize: 14, color: theme.listingDetailsTextMeta, textAlign: 'center' },
    openChatCtaPressable: {
      marginTop: vs(8),
      paddingVertical: vs(6),
      alignItems: 'center' as const,
    },
    openChatCtaText: {
      fontSize: 15,
      color: theme.listingDetailsTextSecondary,
      textAlign: 'center' as const,
    },
  });
}

export type ListingDetailsAskPreviewStyles = ReturnType<typeof createListingDetailsAskPreviewStyles>;
