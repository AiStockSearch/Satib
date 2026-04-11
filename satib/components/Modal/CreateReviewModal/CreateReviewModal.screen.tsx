import React, { useCallback, useMemo } from 'react';
import { Text, View } from 'react-native';
import { RectButton } from 'react-native-gesture-handler';
import { useTheme } from '@shopify/restyle';

import { ModalAppHeader } from '@/components/Molecules/Modal';
import { ModalTextField } from '@/components/Molecules/ModalTextField';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { createCreateReviewModalStyles } from './CreateReviewModal.styles';
import type { CreateReviewModalScreenProps } from './CreateReviewModal.types';

export function CreateReviewModalScreen({
  visible,
  closeLabel,
  showCloseButton = true,
  title,
  subtitle,
  ratingLabel,
  commentLabel,
  inputPlaceholder,
  submitLabel,
  rating,
  comment,
  submitLoading,
  onClose,
  onChangeRating,
  onChangeComment,
  onSubmit,
}: CreateReviewModalScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createCreateReviewModalStyles(theme.colors), [theme.colors]);
  const canSubmit = rating >= 1 && rating <= 5 && comment.trim().length > 0 && !submitLoading;

  const handleSubmit = useCallback(() => {
    if (!canSubmit) return;
    onSubmit();
  }, [canSubmit, onSubmit]);

  return (
    <ModalWrapper visible={visible} onClose={onClose} bottomSheet>
      <View style={styles.card}>
        <ModalAppHeader
          title={title}
          closeLabel={closeLabel}
          showCloseButton={showCloseButton}
          onClose={onClose}
          testIDPrefix='create-review'
        />
        {subtitle ? (
          <Typography variant='caption' weight='regular' style={styles.subtitle} numberOfLines={3}>
            {subtitle}
          </Typography>
        ) : null}

        <Typography variant='caption' weight='semibold' style={styles.ratingLabel}>
          {ratingLabel}
        </Typography>
        <View style={styles.starsRow} testID='create-review-stars'>
          {([1, 2, 3, 4, 5] as const).map((star) => (
            <RectButton
              key={star}
              rippleColor='transparent'
              underlayColor={theme.colors.modalRowPressedBg}
              accessibilityRole='button'
              accessibilityState={{ selected: rating === star }}
              accessibilityLabel={`Рейтинг ${star} из 5`}
              style={styles.starBtn}
              onPress={() => onChangeRating(star)}
              testID={`create-review-star-${star}`}
            >
              <Text style={star <= rating ? styles.starGlyphOn : styles.starGlyphOff}>★</Text>
            </RectButton>
          ))}
        </View>

        <Typography variant='caption' weight='semibold' style={styles.commentLabel}>
          {commentLabel}
        </Typography>
        <ModalTextField
          value={comment}
          placeholder={inputPlaceholder}
          onChangeText={onChangeComment}
          multiline
          numberOfLines={5}
          maxLength={1000}
          testID='create-review-comment'
        />
        <CtaButton
          label={submitLabel}
          onPress={handleSubmit}
          disabled={!canSubmit}
          loading={submitLoading}
          testID='create-review-submit'
          size='s'
          variant='primarySolid'
        />
      </View>
    </ModalWrapper>
  );
}
