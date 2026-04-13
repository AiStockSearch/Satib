import React from 'react';
import { Pressable, View } from 'react-native';
import type { RenderItemParams } from 'react-native-draggable-flatlist';

import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';

import type { MediaDocumentsWizardPhotoTileVm, MediaDocumentsWizardViewStyles } from './types';

type Props = {
  styles: MediaDocumentsWizardViewStyles;
  item: MediaDocumentsWizardPhotoTileVm;
  drag: RenderItemParams<MediaDocumentsWizardPhotoTileVm>['drag'];
  isActive: boolean;
  removeLabel: string;
  coverBadgeLabel: string;
  onRemoveAtIndex: (index: number) => void;
};

export function PhotoTile({
  styles,
  item,
  drag,
  isActive,
  removeLabel,
  coverBadgeLabel,
  onRemoveAtIndex,
}: Props) {
  const isCover = item.index === 0;

  return (
    <Pressable
      onLongPress={drag}
      disabled={isActive}
      style={styles.gridItem}
      testID={`listing-wizard-step3-photo-${item.index}`}
      accessibilityRole="button"
      accessibilityLabel={item.accessibilityLabel}
    >
      <AppImage
        source={{ uri: item.uri }}
        containerStyle={styles.gridItemImage}
        imageStyle={styles.gridItemImage}
        contentFit="cover"
      />
      <Pressable
        style={styles.gridItemRemove}
        onPress={() => onRemoveAtIndex(item.index)}
        accessibilityRole="button"
        accessibilityLabel={removeLabel}
        testID={`listing-wizard-step3-photo-remove-${item.index}`}
        hitSlop={10}
      >
        <Typography weight="bold" style={styles.gridItemRemoveIcon}>
          ×
        </Typography>
      </Pressable>
      {isCover ? (
        <View style={styles.gridItemCoverBadge}>
          <Typography style={styles.gridItemCoverBadgeText}>{coverBadgeLabel}</Typography>
        </View>
      ) : null}
    </Pressable>
  );
}

