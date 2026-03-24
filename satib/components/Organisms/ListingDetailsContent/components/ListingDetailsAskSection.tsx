import React, { memo, useCallback, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { ListingMetaModel } from '../ListingDetailsContent.types';
import { formatListingMeta } from '../utils';
import { listingDetailsSharedStyles } from './ListingDetailsShared.styles';

type Props = {
  questionTitle: string;
  quickQuestions: string[];
  onSubmitQuestion: (message: string) => void;
  listingMeta: ListingMetaModel;
  onPressReport: () => void;
};

export const ListingDetailsAskSection = memo(function ListingDetailsAskSection({
  questionTitle,
  quickQuestions,
  onSubmitQuestion,
  listingMeta,
  onPressReport,
}: Props) {
  const [questionInputValue, setQuestionInputValue] = useState('');
  const hasMessage = questionInputValue.trim().length > 0;

  const handleSubmitQuestion = useCallback(() => {
    if (!hasMessage) return;
    const payload = questionInputValue.trim();
    setQuestionInputValue('');
    onSubmitQuestion(payload);
  }, [hasMessage, onSubmitQuestion, questionInputValue]);

  return (
    <View style={listingDetailsSharedStyles.section}>
      <Typography weight='bold' style={styles.sectionTitle}>{questionTitle}</Typography>
      <View style={styles.askInputWrap}>
        <TextInput
          style={styles.askInput}
          value={questionInputValue}
          onChangeText={setQuestionInputValue}
          placeholder='Здравствуйте!'
          placeholderTextColor='rgba(0,0,0,0.4)'
        />
        <Pressable onPress={handleSubmitQuestion} style={[styles.sendButton, !hasMessage ? styles.sendButtonDisabled : undefined]}>
          <SymbolView name={'paperplane.fill' as any} size={18} tintColor={hasMessage ? '#48AEEA' : 'rgba(72,174,234,0.45)'} />
        </Pressable>
      </View>
      <View style={styles.quickQuestionsRow}>
        {quickQuestions.map((item) => (
          <Pressable key={item} style={styles.quickQuestionChip} onPress={() => setQuestionInputValue(item)}>
            <Typography variant='caption' style={styles.quickQuestionText}>{item}</Typography>
          </Pressable>
        ))}
      </View>
      <Typography variant='caption' style={styles.listingMeta}>{formatListingMeta(listingMeta)}</Typography>
      <Pressable style={styles.reportButton} onPress={onPressReport}>
        <View style={styles.reportContent}>
          <SymbolView name={'exclamationmark.shield' as any} size={18} tintColor='rgba(0,0,0,0.7)' />
          <Typography variant='body' weight='medium' style={styles.reportLabel}>Пожаловаться</Typography>
        </View>
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  sectionTitle: { fontSize: s(16), lineHeight: vs(16), color: '#232325' },
  askInputWrap: {
    marginTop: vs(10),
    borderRadius: s(12),
    backgroundColor: '#F4F5F7',
    minHeight: vs(120),
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: s(12),
    paddingTop: vs(12),
  },
  askInput: { flex: 1, fontSize: 16, color: '#232325' },
  sendButton: { width: s(30), alignItems: 'center', justifyContent: 'center', marginTop: vs(2) },
  sendButtonDisabled: { opacity: 0.6 },
  quickQuestionsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: s(4), marginTop: vs(10) },
  quickQuestionChip: { backgroundColor: '#3F434D', borderRadius: s(6), paddingHorizontal: s(10), paddingVertical: vs(6) },
  quickQuestionText: { color: '#fff' },
  listingMeta: { marginTop: vs(16), color: 'rgba(0,0,0,0.38)', fontSize: 12, lineHeight: vs(14) },
  reportButton: {
    marginTop: vs(12),
    minHeight: vs(38),
    borderRadius: s(12),
    backgroundColor: '#F2F3F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportContent: { flexDirection: 'row', alignItems: 'center', gap: s(8) },
  reportLabel: { color: 'rgba(0,0,0,0.7)', fontSize: 14 },
});
