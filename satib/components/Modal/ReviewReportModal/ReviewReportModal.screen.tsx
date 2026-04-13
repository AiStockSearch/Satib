import React from 'react';
import { ScrollView, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { ModalAppHeader } from '@/components/Molecules/Modal';
import { ModalTextField } from '@/components/Molecules/ModalTextField';
import { SettingsFormCheckboxRow } from '@/components/Molecules/SettingsFormCheckboxRow/SettingsFormCheckboxRow';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { createReviewReportModalStyles } from './ReviewReportModal.styles';
import type { ReviewReportModalScreenProps } from './ReviewReportModal.types';
import { CtaButton } from '@/components/Molecules/CtaButton';

export function ReviewReportModalScreen({
  visible,
  closeLabel,
  showCloseButton = true,
  title,
  reasonsTitle,
  reasonsEmptyHint,
  commentLabel,
  commentPlaceholder,
  submitLabel,
  cancelLabel,
  submitLoading = false,
  selectedReasonIds,
  comment,
  reasons,
  onClose,
  onToggleReason,
  onChangeComment,
  onSubmit,
  onCancel,
}: ReviewReportModalScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(() => createReviewReportModalStyles(theme.colors), [theme.colors]);
  const canSubmit = selectedReasonIds.length > 0 && !submitLoading;

  const handleSubmit = React.useCallback(() => {
    if (!canSubmit) return;
    onSubmit({ reasons: [...selectedReasonIds], comment });
  }, [canSubmit, comment, onSubmit, selectedReasonIds]);

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor='transparent'>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <ModalAppHeader
          title={title}
          closeLabel={closeLabel}
          showCloseButton={showCloseButton}
          onClose={onClose}
          testIDPrefix='review-report'
        />

        <Typography weight='medium' style={styles.sectionTitle}>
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
        {selectedReasonIds.length === 0 && reasonsEmptyHint ? (
          <Typography variant='caption' style={styles.validationHint}>
            {reasonsEmptyHint}
          </Typography>
        ) : null}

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

        <CtaButton
          label={submitLabel}
          onPress={handleSubmit}
          disabled={!canSubmit}
          loading={submitLoading}
          testID='review-report-submit'
          size='s'
          variant='primarySolid'
        />
        <View style={styles.cancelButtonWrap}>
          <CtaButton
            label={cancelLabel}
            onPress={onCancel}
            testID='review-report-cancel'
            size='s'
            variant='destructive'
          />
        </View>
      </ScrollView>

    </ModalWrapper>
  );
}
