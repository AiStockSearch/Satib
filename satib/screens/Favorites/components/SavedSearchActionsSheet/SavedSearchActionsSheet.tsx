import React from 'react';
import { View } from 'react-native';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { savedSearchActionsSheetStyles as styles } from './SavedSearchActionsSheet.styles';
import type { SavedSearchActionsSheetProps } from './SavedSearchActionsSheet.types';

export function SavedSearchActionsSheet({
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
  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor='transparent'>
      <View style={styles.card}>
        <Typography weight='bold' style={styles.title}>
          {title}
        </Typography>
        {description ? (
          <Typography variant='body' weight='light' style={styles.description}>
            {description}
          </Typography>
        ) : null}

        <CtaButton
          label={applyLabel}
          onPress={onApply}
          testID={`${testIDPrefix}-apply`}
          size='s'
          flex
          variant='primary'
        />

        <CtaButton
          label={editLabel}
          onPress={onEdit}
          testID={`${testIDPrefix}-edit`}
          size='s'
          flex
          variant='secondary'
        />
      </View>
    </ModalWrapper>
  );
}
