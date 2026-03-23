import React from 'react';
import { Pressable, View } from 'react-native';

import { ModalTextField } from '@/components/Molecules/ModalTextField';
import { SettingsFormCheckboxRow } from '@/components/Molecules/SettingsFormCheckboxRow/SettingsFormCheckboxRow';
import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { reviewReportModalStyles as styles } from './ReviewReportModal.styles';
import type { ReviewReportModalScreenProps } from './ReviewReportModal.types';

export function ReviewReportModalScreen({
  visible,
  closeLabel,
  title,
  reasonsTitle,
  commentLabel,
  commentPlaceholder,
  submitLabel,
  cancelLabel,
  selectedReasonIds,
  comment,
  reasons,
  onClose,
  onToggleReason,
  onChangeComment,
  onSubmit,
  onCancel,
}: ReviewReportModalScreenProps) {
  const canSubmit = selectedReasonIds.length > 0;

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor='transparent'>
      <View style={styles.card}>
        <Pressable onPress={onClose} testID='review-report-close' style={styles.closeButton}>
        <Typography variant='body' weight='semibold' onPress={onClose} style={styles.closeText}>
          {closeLabel}
        </Typography>
        </Pressable>

        <Typography  weight='bold' style={styles.title}>
          {title}
        </Typography>

        <Typography  weight='regular' style={styles.sectionTitle}>
          {reasonsTitle}
        </Typography>
        <View style={styles.reasonsWrap}>
          {reasons.map((reason) => (
            <SettingsFormCheckboxRow
              key={reason.id}
              label={reason.label}
              checked={selectedReasonIds.includes(reason.id)}
              onToggle={() => onToggleReason(reason.id)}
              testID={`review-report-reason-${reason.id}`}
            />
          ))}
        </View>

        <View style={styles.commentWrap}>
          <ModalTextField
            label={commentLabel}
            value={comment}
            placeholder={commentPlaceholder}
            onChangeText={onChangeComment}
            multiline
            numberOfLines={5}
            maxLength={1000}
            testID='review-report-comment'
          />
        </View>

        <Pressable
          accessibilityRole='button'
          testID='review-report-submit'
          onPress={onSubmit}
          disabled={!canSubmit}
          style={[styles.button, styles.submitButton, !canSubmit && styles.submitButtonDisabled]}
        >
          <Typography variant='button' weight='bold' family='inter' style={styles.submitText}>
            {submitLabel}
          </Typography>
        </Pressable>
        <Pressable accessibilityRole='button' testID='review-report-cancel' onPress={onCancel} style={[styles.button, styles.cancelButton]}>
          <Typography variant='button' weight='medium' family='inter' style={styles.cancelText}>
            {cancelLabel}
          </Typography>
        </Pressable>
      </View>
    </ModalWrapper>
  );
}
