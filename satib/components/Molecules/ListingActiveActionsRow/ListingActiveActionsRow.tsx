import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { ListingActiveActionsRowProps } from './ListingActiveActionsRow.types';

const GLYPH = '{{GLYPH}}';

const BOLT_SVG_TEMPLATE = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.3615 7.81584C10.2787 7.81584 10.2115 7.74868 10.2115 7.66584V1.95288C10.2115 1.80843 10.0274 1.74745 9.94119 1.86333L4.19558 9.58531C4.01151 9.8327 4.18808 10.1842 4.49644 10.1842H7.63847C7.72131 10.1842 7.78847 10.2513 7.78847 10.3342V16.0471C7.78847 16.1916 7.97259 16.2525 8.05881 16.1367L13.8044 8.41469C13.9885 8.1673 13.8119 7.81584 13.5036 7.81584H10.3615Z" stroke="${GLYPH}" stroke-width="1.125"/>
</svg>
`;

function createListingActiveStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: { marginTop: vs(10), flexDirection: 'row', gap: s(4) },
    greenBtn: {
      flex: 1,
      height: vs(35),
      borderRadius: 10,
      backgroundColor: colors.advertisementPromoteCtaBg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: s(4),
      marginRight: s(10),
    },
    greenBtnText: { color: colors.advertisementPromoteCtaLabel, fontSize: s(14) },
    dotsBtn: {
      width: s(35),
      height: vs(35),
      borderRadius: 10,
      backgroundColor: colors.advertisementFilterSurface,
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
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createListingActiveStyles(theme.colors), [theme.colors]);
  const boltGlyph = theme.colors.advertisementPromoteCtaGlyph;
  const moreTint = theme.colors.advertisementListStatusIconStroke;
  const boltSvg = useMemo(() => BOLT_SVG_TEMPLATE.split(GLYPH).join(boltGlyph), [boltGlyph]);

  return (
    <View style={styles.root}>
      <TouchableOpacity
        accessibilityRole='button'
        style={styles.greenBtn}
        onPress={onPressAdvertise}
        testID={advertiseTestID}
      >
        <SvgXml xml={boltSvg} width={16} height={16} />
        <Typography variant='body' weight='semibold' style={styles.greenBtnText}>
          {advertiseLabel}
        </Typography>
      </TouchableOpacity>
      <TouchableOpacity
        accessibilityRole='button'
        style={styles.dotsBtn}
        onPress={onPressMore}
        testID={moreTestID}
      >
        <SymbolView name={'ellipsis' as any} size={16} tintColor={moreTint} />
      </TouchableOpacity>
    </View>
  );
});
