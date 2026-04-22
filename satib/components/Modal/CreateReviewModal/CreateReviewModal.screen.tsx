import { useTheme } from '@shopify/restyle';
import { useCallback, useMemo } from 'react';
import { Keyboard, Text, View } from 'react-native';
import { RectButton } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { ModalAppHeader } from '@/components/Molecules/Modal';
import { ModalTextField } from '@/components/Molecules/ModalTextField';
import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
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
  const insets=useSafeAreaInsets()
  const styles = useMemo(() => createCreateReviewModalStyles(theme.colors), [theme.colors]);
  const canSubmit = rating >= 1 && rating <= 5 && comment.trim().length > 0 && !submitLoading;

  const handleSubmit = useCallback(() => {
    if (!canSubmit) return;
    Keyboard.dismiss();
    onSubmit();
  }, [canSubmit, onSubmit]);

  if (!visible) return null;

  return (
    <View style={{ 
      paddingTop:insets.top+vs(16),
      paddingBottom:insets.bottom+vs(16),
      paddingHorizontal:s(16),
      flex: 1, backgroundColor: colorsConstants.mainColor.background, position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10000 }}>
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
    </View>
  );
}
