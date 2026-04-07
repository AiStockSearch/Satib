import React from 'react';
import { Pressable } from 'react-native';
import type { RenderItemParams } from 'react-native-draggable-flatlist';

import { AppImage } from '@/components/Molecules/AppImage';
import { SymbolView } from 'expo-symbols';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import type { MediaDocumentsWizardPhotoTileVm, MediaDocumentsWizardViewStyles } from './types';

type Props = {
  styles: MediaDocumentsWizardViewStyles;
  item: MediaDocumentsWizardPhotoTileVm;
  drag: RenderItemParams<MediaDocumentsWizardPhotoTileVm>['drag'];
  isActive: boolean;
  removeLabel: string;
  onRemoveAtIndex: (index: number) => void;
};

export function PhotoTile({ styles, item, drag, isActive, removeLabel, onRemoveAtIndex }: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const colors = theme.colors;

  return (
    <Pressable
      onLongPress={drag}
      disabled={isActive}
      style={styles.gridItem}
      testID={`listing-wizard-step3-photo-${item.index}`}
      accessibilityRole="image"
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
      >
        <SymbolView name="multiply" size={16} tintColor={colors.figmaTextPrimary} />
      </Pressable>
    </Pressable>
  );
}

