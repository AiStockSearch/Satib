import { SymbolView } from 'expo-symbols';
import { memo, useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { s, vs } from '@/utils/scale';

import { CtaButton } from '../CtaButton';
import type { ListingRepublishActionsRowProps } from './ListingRepublishActionsRow.types';

import { colors as colorsConstants } from '@/constants/Colors';

function createStyles() {
  return StyleSheet.create({
    root: {
      marginTop: vs(10),
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(8),
      alignSelf: 'stretch'
    },
    trashBtn: {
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

export const ListingRepublishActionsRow = memo(function ListingRepublishActionsRow({
  republishLabel,
  onPressRepublish,
  onPressDelete,
  deleteAccessibilityLabel,
  republishTestID,
  deleteTestID,
}: ListingRepublishActionsRowProps) {
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.root}>
      <CtaButton
        label={republishLabel}
        flex
        onPress={onPressRepublish}
        testID={republishTestID}
        variant='primarySolid'
        size='s'
      />
      <TouchableOpacity
        accessibilityRole='button'
        accessibilityLabel={deleteAccessibilityLabel}
        style={styles.trashBtn}
        onPress={onPressDelete}
        testID={deleteTestID}
      >
        <SymbolView name={'trash' as any} size={22} tintColor={colorsConstants.mainColor.text} />
      </TouchableOpacity>
    </View>
  );
});
