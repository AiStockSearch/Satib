import React, { memo, useCallback, useMemo, useRef, useState } from 'react';
import type { TextInput as RNTextInput } from 'react-native';
import { View } from 'react-native';
import { Pressable, TextInput } from 'react-native-gesture-handler';
import { SymbolView } from 'expo-symbols';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

import type { AskSellerSubmitOptions } from '../../ListingDetailsContent.types';
import { createListingDetailsAskComposeStyles } from './ListingDetailsAskSection.styles';

type Props = {
  questionTitle: string;
  sectionTitleStyle: { fontSize: number; lineHeight: number; color: string };
  inputPlaceholder: string;
  quickQuestions: string[];
  onSubmitQuestion: (message: string, options?: AskSellerSubmitOptions) => void | Promise<void>;
};

export const ListingDetailsAskCompose = memo(function ListingDetailsAskCompose({
  questionTitle,
  sectionTitleStyle,
  inputPlaceholder,
  quickQuestions,
  onSubmitQuestion,
}: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createListingDetailsAskComposeStyles(theme.colors), [theme.colors]);
  const safeQuickQuestions = quickQuestions ?? [];

  const [questionInputValue, setQuestionInputValue] = useState('');
  const questionInputRef = useRef<RNTextInput | null>(null);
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

  const handleQuickQuestion = useCallback((text: string) => {
    const payload = text.trim();
    if (!payload) return;
    setQuestionInputValue(payload);
    requestAnimationFrame(() => {
      questionInputRef.current?.focus();
    });
  }, []);

  const focusQuestionInput = useCallback(() => {
    questionInputRef.current?.focus();
  }, []);

  return (
    <>
      <Typography weight='bold' style={sectionTitleStyle}>{questionTitle}</Typography>
      <Pressable style={styles.askInputWrap} onPress={focusQuestionInput}>
        <TextInput
          ref={
            questionInputRef as unknown as React.Ref<
              React.ComponentRef<typeof TextInput>
            >
          }
          style={styles.askInput}
          value={questionInputValue}
          onChangeText={setQuestionInputValue}
          multiline={true}
          placeholder={inputPlaceholder}
          placeholderTextColor={theme.colors.listingDetailsPlaceholder}
          testID='listing-ask-seller-input'
        />
        <Pressable
          onPress={handleSubmitQuestion}
          style={({ pressed }) => [
            styles.sendButton,
            !hasMessage ? styles.sendButtonDisabled : undefined,
            pressed && hasMessage ? styles.quickQuestionChipPressed : undefined,
          ]}
        >
          <SymbolView
            name={'paperplane.fill' as any}
            size={18}
            tintColor={hasMessage ? theme.colors.listingDetailsSendIconActive : theme.colors.listingDetailsSendIconMuted}
          />
        </Pressable>
      </Pressable>
      <View style={styles.quickQuestionsRow}>
        {safeQuickQuestions.map((item, index) => (
          <Pressable
            key={`quick-q-${index}-${item}`}
            style={({ pressed }) => [styles.quickQuestionChip, pressed && styles.quickQuestionChipPressed]}
            onPress={() => void handleQuickQuestion(item)}
            testID={`listing-quick-question-${index}`}
          >
            <Typography variant='caption' style={styles.quickQuestionText}>{item}</Typography>
          </Pressable>
        ))}
      </View>
    </>
  );
});
