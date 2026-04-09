import React, { memo } from 'react';
import { View } from 'react-native';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';

import type { MediaDocumentsWizardVideoRowVm, MediaDocumentsWizardViewStyles } from './types';

type Props = {
  styles: MediaDocumentsWizardViewStyles;
  row: MediaDocumentsWizardVideoRowVm;
  removeLabel: string;
  onRemoveAtIndex: (index: number) => void;
};

export const VideoRow = memo(function VideoRow({ styles, row, removeLabel, onRemoveAtIndex }: Props) {
  return (
    <View style={styles.videoRow} testID={`listing-wizard-step3-video-${row.index}`}>
      <Typography style={styles.videoRowLabel}>{row.label}</Typography>
      <CtaButton
        size="s"
        variant="dangerSubtle"
        label={removeLabel}
        onPress={() => onRemoveAtIndex(row.index)}
        testID={`listing-wizard-step3-video-remove-${row.index}`}
      />
    </View>
  );
});

