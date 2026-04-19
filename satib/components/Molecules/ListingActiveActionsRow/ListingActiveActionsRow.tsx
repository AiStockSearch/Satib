import { colors as colorsConstants } from '@/constants/Colors';
import { s, vs } from '@/utils/scale';
import { SymbolView } from 'expo-symbols';
import { memo, useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { CtaButton } from '../CtaButton';
import type { ListingActiveActionsRowProps } from './ListingActiveActionsRow.types';

const BOLT_SVG_TEMPLATE = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.3615 7.81584C10.2787 7.81584 10.2115 7.74868 10.2115 7.66584V1.95288C10.2115 1.80843 10.0274 1.74745 9.94119 1.86333L4.19558 9.58531C4.01151 9.8327 4.18808 10.1842 4.49644 10.1842H7.63847C7.72131 10.1842 7.78847 10.2513 7.78847 10.3342V16.0471C7.78847 16.1916 7.97259 16.2525 8.05881 16.1367L13.8044 8.41469C13.9885 8.1673 13.8119 7.81584 13.5036 7.81584H10.3615Z" stroke="currentColor" stroke-width="1.125"/>
</svg>
`;

function createListingActiveStyles() {
  return StyleSheet.create({
    root: {
      marginTop: vs(10),
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(8),
      alignSelf: 'stretch',
    },
    dotsBtn: {
      width: s(35),
      height: vs(35),
      borderRadius: 10,
      borderWidth: 1,
      borderColor: colorsConstants.footerLink.text,
      backgroundColor: colorsConstants.footerLink.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}

export const ListingActiveActionsRow = memo(function ListingActiveActionsRow({
  advertiseLabel,
  onPressAdvertise,
  onPressMore,
  advertiseTestID,
  moreTestID,
}: ListingActiveActionsRowProps) {
  const styles = useMemo(() => createListingActiveStyles(), []);

  return (
    <View style={styles.root}>
      <CtaButton
        flex
        label={advertiseLabel}
        onPress={onPressAdvertise}
        testID={advertiseTestID}
        variant='successSolid'
        size='s'
        leftSlot={<SvgXml xml={BOLT_SVG_TEMPLATE} width={16} height={16} color={colorsConstants.badge.backgroundColor} />}
      />
      <TouchableOpacity
        accessibilityRole='button'
        style={styles.dotsBtn}
        onPress={onPressMore}
        testID={moreTestID}
      >
        <SymbolView name={'ellipsis' as any} size={22} tintColor={colorsConstants.footerLink.text} />
      </TouchableOpacity>
    </View>
  );
});
