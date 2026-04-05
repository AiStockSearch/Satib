import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import { CtaButton } from '../CtaButton';
import type { ListingRepublishActionsRowProps } from './ListingRepublishActionsRow.types';

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: { marginTop: vs(10), flexDirection: 'row', alignItems: 'center', gap: s(8), alignSelf: 'stretch' },
    trashBtn: {
      width: s(35),
      height: vs(35),
      borderRadius: 10,
      backgroundColor: colors.figmaBgTertiary,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}

export const ListingRepublishActionsRow = memo(function ListingRepublishActionsRow({
  republishLabel,
  onPressRepublish,
  onPressDelete,
  republishTestID,
  deleteTestID,
}: ListingRepublishActionsRowProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  const stroke = theme.colors.advertisementListStatusIconStroke;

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
        style={styles.trashBtn}
        onPress={onPressDelete}
        testID={deleteTestID}
      >
        <SymbolView name={'trash' as any} size={16} tintColor={stroke} />
      </TouchableOpacity>
    </View>
  );
});
