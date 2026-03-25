import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { ListingModerationActionsRowProps } from './ListingModerationActionsRow.types';

const GLYPH = '{{GLYPH}}';

const EDIT_PEN_TEMPLATE = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.94452 2.70041L3.78702 9.21791C3.55452 9.46541 3.32952 9.95291 3.28452 10.2904L3.00702 12.7204C2.90952 13.5979 3.53952 14.1979 4.40952 14.0479L6.82452 13.6354C7.16202 13.5754 7.63452 13.3279 7.86702 13.0729L14.0245 6.55541C15.0895 5.43041 15.5695 4.14791 13.912 2.58041C12.262 1.02791 11.0095 1.57541 9.94452 2.70041Z" stroke="${GLYPH}" stroke-width="1.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.91797 3.78906C9.24047 5.85906 10.9205 7.44156 13.0055 7.65156" stroke="${GLYPH}" stroke-width="1.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M2.25 16.5H15.75" stroke="${GLYPH}" stroke-width="1.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

function createListingModerationStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: { marginTop: vs(10), flexDirection: 'row', gap: s(2) },
    editBtn: {
      backgroundColor: colors.listingModerationActionTrayBg,
      flex: 1,
      flexDirection: 'row',
      height: vs(35),
      borderRadius: 10,
      gap: s(4),
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: s(10),
    },
    editBtnText: { color: colors.advertisementListStatusIconStroke, fontSize: s(14) },
    trashBtn: {
      backgroundColor: colors.listingModerationActionTrayBg,
      width: s(35),
      height: vs(35),
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}

export const ListingModerationActionsRow = memo(function ListingModerationActionsRow({
  editLabel,
  onPressEdit,
  onPressDelete,
  editTestID,
  deleteTestID,
}: ListingModerationActionsRowProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createListingModerationStyles(theme.colors), [theme.colors]);
  const stroke = theme.colors.advertisementListStatusIconStroke;
  const penSvg = useMemo(() => EDIT_PEN_TEMPLATE.split(GLYPH).join(stroke), [stroke]);

  return (
    <View style={styles.root}>
      <TouchableOpacity accessibilityRole='button' style={styles.editBtn} onPress={onPressEdit} testID={editTestID}>
        <SvgXml xml={penSvg} width={16} height={16} />
        <Typography variant='body' weight='medium' style={styles.editBtnText}>
          {editLabel}
        </Typography>
      </TouchableOpacity>
      <TouchableOpacity
        accessibilityRole='button'
        style={styles.trashBtn}
        onPress={onPressDelete}
        testID={deleteTestID}
      >
        <SymbolView name={'trash' as any} size={16} tintColor={stroke} />
      </TouchableOpacity>
    </View>
  );
});
