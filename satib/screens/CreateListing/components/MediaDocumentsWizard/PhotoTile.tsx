import { Pressable, View } from 'react-native';
import type { RenderItemParams } from 'react-native-draggable-flatlist';
import { SvgXml } from 'react-native-svg';
import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import { colors as colorConstants } from '@/constants/Colors';
import { s } from '@/utils/scale';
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
const removeIcon = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.0625 3.9375L3.9375 14.0625" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M14.0625 14.0625L3.9375 3.9375" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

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
        <SvgXml
          xml={removeIcon}
          width={s(16)}
          height={s(16)}
          color={colorConstants.dangerPrimary.text}
        />
      </Pressable>
      {isCover ? (
        <View style={styles.gridItemCoverBadge}>
          <Typography style={styles.gridItemCoverBadgeText}>{coverBadgeLabel}</Typography>
        </View>
      ) : null}
    </Pressable>
  );
}

