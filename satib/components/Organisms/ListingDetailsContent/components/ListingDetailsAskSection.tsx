import React, { memo, useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { AskSellerSubmitOptions } from '../ListingDetailsContent.types';
import { useListingDetailsSharedStyles } from './useListingDetailsSharedStyles';

type Props = {
  questionTitle: string;
  inputPlaceholder: string;
  reportLabel: string;
  quickQuestions: string[];
  onSubmitQuestion: (message: string, options?: AskSellerSubmitOptions) => void | Promise<void>;
  listingMetaLine: string;
  onPressReport: () => void;
};

export const ListingDetailsAskSection = memo(function ListingDetailsAskSection({
  questionTitle,
  inputPlaceholder,
  reportLabel,
  quickQuestions,
  onSubmitQuestion,
  listingMetaLine,
  onPressReport,
}: Props) {
  const safeQuickQuestions = quickQuestions ?? [];
  const theme = useTheme<AppRestyleTheme>();
  const shared = useListingDetailsSharedStyles();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        sectionTitle: { fontSize: s(16), lineHeight: vs(16), color: theme.colors.listingDetailsTextPrimary },
        askInputWrap: {
          marginTop: vs(10),
          borderRadius: s(12),
          backgroundColor: theme.colors.listingDetailsInputSurface,
          minHeight: vs(120),
          flexDirection: 'row',
          alignItems: 'flex-start',
          paddingHorizontal: s(12),
          paddingTop: vs(12),
        },
        askInput: { flex: 1, fontSize: 16, color: theme.colors.listingDetailsTextPrimary },
        sendButton: { width: s(30), alignItems: 'center', justifyContent: 'center', marginTop: vs(2) },
        sendButtonDisabled: { opacity: 0.6 },
        quickQuestionsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: s(4), marginTop: vs(10) },
        quickQuestionChip: {
          backgroundColor: theme.colors.listingDetailsQuickChipBg,
          borderRadius: s(6),
          paddingHorizontal: s(10),
          paddingVertical: vs(6),
        },
        quickQuestionText: { color: theme.colors.listingDetailsQuickChipLabel },
        listingMeta: {
          marginTop: vs(16),
          color: theme.colors.listingDetailsTextMeta,
          fontSize: 12,
          lineHeight: vs(14),
        },
        reportButton: {
          marginTop: vs(12),
          minHeight: vs(38),
          borderRadius: s(12),
          backgroundColor: theme.colors.listingDetailsReportRowBg,
          alignItems: 'center',
          justifyContent: 'center',
        },
        reportContent: { flexDirection: 'row', alignItems: 'center', gap: s(8) },
        reportLabel: { color: theme.colors.listingDetailsTextSecondary, fontSize: 14 },
      }),
    [theme]
  );

  const [questionInputValue, setQuestionInputValue] = useState('');
  const hasMessage = questionInputValue.trim().length > 0;

  const handleSubmitQuestion = useCallback(async () => {
    if (!hasMessage) return;
    const payload = questionInputValue.trim();
    try {
      await Promise.resolve(onSubmitQuestion(payload));
      setQuestionInputValue('');
    } catch {
      // Ошибку показывает connected-слой; текст остаётся в поле.
    }
  }, [hasMessage, onSubmitQuestion, questionInputValue]);

  const handleQuickQuestion = useCallback(
    async (text: string) => {
      const payload = text.trim();
      if (!payload) return;
      setQuestionInputValue(payload);
      try {
        await Promise.resolve(onSubmitQuestion(payload));
        setQuestionInputValue('');
      } catch {
        // Ошибку показывает connected (Alert); текст остаётся в поле.
      }
    },
    [onSubmitQuestion]
  );

  return (
    <View style={shared.section}>
      <Typography weight='bold' style={styles.sectionTitle}>{questionTitle}</Typography>
      <View style={styles.askInputWrap}>
        <TextInput
          style={styles.askInput}
          value={questionInputValue}
          onChangeText={setQuestionInputValue}
          placeholder={inputPlaceholder}
          placeholderTextColor={theme.colors.listingDetailsPlaceholder}
        />
        <Pressable onPress={handleSubmitQuestion} style={[styles.sendButton, !hasMessage ? styles.sendButtonDisabled : undefined]}>
          <SymbolView
            name={'paperplane.fill' as any}
            size={18}
            tintColor={hasMessage ? theme.colors.listingDetailsSendIconActive : theme.colors.listingDetailsSendIconMuted}
          />
        </Pressable>
      </View>
      <View style={styles.quickQuestionsRow}>
        {safeQuickQuestions.map((item, index) => (
          <Pressable
            key={`quick-q-${index}-${item}`}
            style={styles.quickQuestionChip}
            onPress={() => void handleQuickQuestion(item)}
            testID={`listing-quick-question-${index}`}
          >
            <Typography variant='caption' style={styles.quickQuestionText}>{item}</Typography>
          </Pressable>
        ))}
      </View>
      <Typography variant='caption' style={styles.listingMeta}>{listingMetaLine}</Typography>
      <Pressable style={styles.reportButton} onPress={onPressReport}>
        <View style={styles.reportContent}>
          <SymbolView name={'exclamationmark.shield' as any} size={18} tintColor={theme.colors.listingDetailsReportIcon} />
          <Typography variant='body' weight='medium' style={styles.reportLabel}>{reportLabel}</Typography>
        </View>
      </Pressable>
    </View>
  );
});
