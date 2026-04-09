import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, vs } from '@/utils/scale';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import type { SavedSearchActionsSheetProps } from './SavedSearchActionsSheet.types';

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      gap: ms(10),
      borderRadius: ms(16),
      width: '100%',
    },
    title: {
      textAlign: 'left',
      fontSize: ms(18),
      fontWeight: 'bold',
      color: colors.modalTitleText,
    },
    description: {
      textAlign: 'left',
      color: colors.modalMetaMuted,
      fontSize: ms(14),
      lineHeight: ms(20),
      marginBottom: vs(4),
    },
  });
}

export const SavedSearchActionsSheet = memo(function SavedSearchActionsSheet({
  visible,
  title,
  description,
  applyLabel,
  editLabel,
  onApply,
  onEdit,
  onClose,
  testIDPrefix = 'favorites-saved-search-actions',
}: SavedSearchActionsSheetProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor="transparent">
      <View style={styles.card}>
        <Typography weight="bold" style={styles.title}>
          {title}
        </Typography>
        {description ? (
          <Typography variant="body" weight="light" style={styles.description}>
            {description}
          </Typography>
        ) : null}

        <CtaButton
          label={applyLabel}
          onPress={onApply}
          testID={`${testIDPrefix}-apply`}
          size="s"
          variant="primary"
        />

        <CtaButton
          label={editLabel}
          onPress={onEdit}
          testID={`${testIDPrefix}-edit`}
          size="s"
          variant="secondary"
        />
      </View>
    </ModalWrapper>
  );
});

