import React from 'react';
import { Pressable, View } from 'react-native';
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
      {isCover ? (
        <View style={styles.gridItemCoverInset}>
          <AppImage
            source={{ uri: item.uri }}
            containerStyle={styles.gridItemCoverImage}
            imageStyle={styles.gridItemCoverImage}
            contentFit="cover"
          />
        </View>
      ) : (
        <AppImage
          source={{ uri: item.uri }}
          containerStyle={styles.gridItemImage}
          imageStyle={styles.gridItemImage}
          contentFit="cover"
        />
      )}
      <Pressable
        style={styles.gridItemRemove}
        onPress={() => onRemoveAtIndex(item.index)}
        accessibilityRole="button"
        accessibilityLabel={removeLabel}
        testID={`listing-wizard-step3-photo-remove-${item.index}`}
        hitSlop={10}
      >
        <SymbolView name="multiply" size={16} tintColor={colors.foregroundRegular} />
      </Pressable>
    </Pressable>
  );
}

