import React from 'react';
import { View } from 'react-native';

import { ModalAppHeader } from '@/components/Molecules/Modal';
import { ModalTextField } from '@/components/Molecules/ModalTextField';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { reviewReplyModalStyles as styles } from './ReviewReplyModal.styles';
import type { ReviewReplyModalScreenProps } from './ReviewReplyModal.types';

export function ReviewReplyModalScreen({
  visible,
  closeLabel,
  showCloseButton = true,
  title,
  inputPlaceholder,
  inputMaxLength = 4000,
  submitLabel,
  value,
  submitLoading,
  onClose,
  onChangeValue,
  onSubmit,
}: ReviewReplyModalScreenProps) {
  const canSubmit = value.trim().length > 0 && !submitLoading;

  return (
    <ModalWrapper visible={visible} onClose={onClose} bottomSheet backgroundColor='transparent'>
      <View style={styles.card}>
        <ModalAppHeader
          title={title}
          closeLabel={closeLabel}
          showCloseButton={showCloseButton}
          onClose={onClose}
          testIDPrefix='review-reply'
        />
        <ModalTextField
          value={value}
          placeholder={inputPlaceholder}
          onChangeText={onChangeValue}
          multiline
          numberOfLines={10}
          maxLength={inputMaxLength}
          testID='review-reply-input'
        />
        <CtaButton
          label={submitLabel}
          onPress={onSubmit}
          disabled={!canSubmit}
          loading={submitLoading}
          testID='review-reply-submit'
          size='s'
          variant='primarySolid'
        />
      </View>
    </ModalWrapper>
  );
}
