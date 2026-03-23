import React from 'react';
import { Pressable, View } from 'react-native';

import { ModalTextField } from '@/components/Molecules/ModalTextField';
import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { reviewReplyModalStyles as styles } from './ReviewReplyModal.styles';
import type { ReviewReplyModalScreenProps } from './ReviewReplyModal.types';

export function ReviewReplyModalScreen({
  visible,
  closeLabel,
  title,
  inputPlaceholder,
  submitLabel,
  value,
  onClose,
  onChangeValue,
  onSubmit,
}: ReviewReplyModalScreenProps) {
  const canSubmit = value.trim().length > 0;

  return (
    <ModalWrapper visible={visible} onClose={onClose} bottomSheet backgroundColor='transparent'>
      <View style={styles.card}>
        <Pressable onPress={onClose} testID='review-reply-close' style={styles.closeButton}>
        <Typography variant='body' weight='semibold' onPress={onClose} style={styles.closeText}>
          {closeLabel}
        </Typography>
        </Pressable>
        <Typography variant='title' weight='bold' style={styles.title}>
          {title}
        </Typography>
        <ModalTextField
          value={value}
          placeholder={inputPlaceholder}
          onChangeText={onChangeValue}
          multiline
          numberOfLines={5}
          maxLength={1000}
          testID='review-reply-input'
        />
        <Pressable
          accessibilityRole='button'
          onPress={onSubmit}
          disabled={!canSubmit}
          style={[styles.button, !canSubmit && styles.buttonDisabled]}
          testID='review-reply-submit'
        >
          <Typography variant='button' weight='bold' style={styles.buttonText}>
            {submitLabel}
          </Typography>
        </Pressable>
      </View>
    </ModalWrapper>
  );
}
