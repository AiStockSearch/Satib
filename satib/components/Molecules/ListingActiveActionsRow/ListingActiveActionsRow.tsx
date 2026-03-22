import { SymbolView } from 'expo-symbols';
import React, { memo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { ListingActiveActionsRowProps } from './ListingActiveActionsRow.types';
import { SvgXml } from 'react-native-svg';

const svg=`
<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.3615 7.81584C10.2787 7.81584 10.2115 7.74868 10.2115 7.66584V1.95288C10.2115 1.80843 10.0274 1.74745 9.94119 1.86333L4.19558 9.58531C4.01151 9.8327 4.18808 10.1842 4.49644 10.1842H7.63847C7.72131 10.1842 7.78847 10.2513 7.78847 10.3342V16.0471C7.78847 16.1916 7.97259 16.2525 8.05881 16.1367L13.8044 8.41469C13.9885 8.1673 13.8119 7.81584 13.5036 7.81584H10.3615Z" stroke="white" stroke-width="1.125"/>
</svg>
`

export const ListingActiveActionsRow = memo(function ListingActiveActionsRow({
  advertiseLabel,
  onPressAdvertise,
  onPressMore,
  advertiseTestID,
  moreTestID,
}: ListingActiveActionsRowProps) {
  return (
    <View style={styles.root}>
      <TouchableOpacity
        accessibilityRole='button'
        style={styles.greenBtn}
        onPress={onPressAdvertise}
        testID={advertiseTestID}
      >
        <SvgXml xml={svg} width={16} height={16} />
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
        <SymbolView name={'ellipsis' as any} size={16} tintColor='#45484B' />
      </TouchableOpacity>
    </View>
  );
});

const styles = StyleSheet.create({
  root: { marginTop: vs(10), flexDirection: 'row', gap: s(4) },
  greenBtn: {
    flex: 1,
    height: vs(35),
    borderRadius: 10,
    backgroundColor: '#6EC684',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(4),
    marginRight:s(10),
  },
  greenBtnText: { color: '#fff',fontSize:s(14) },
  dotsBtn: {
    width: s(35),
    height: vs(35),
    borderRadius: 10,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
