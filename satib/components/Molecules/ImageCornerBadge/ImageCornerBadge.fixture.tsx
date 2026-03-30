/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';
import { ImageCornerBadge } from './ImageCornerBadge';

const Wrapper=({children}:{children:React.ReactNode})=>{
  return (
    <View style={{flex:1, borderWidth: 1,borderColor: 'red',position: 'relative', left: 6, top: 6,alignItems: 'center',justifyContent: 'center' }}>
      <View style={{ borderWidth: 1,borderColor: 'blue',height: 50,width: 80 }}>
      {children}
      </View>
    </View>
  )
}

export default {
  NewGreen: () => <Wrapper><ImageCornerBadge label='NEW' color='rgb(110,198,132)' /></Wrapper>,
  SaleRed: () => <Wrapper><ImageCornerBadge label='SALE' color='rgb(226,85,85)' /></Wrapper>,
  TopBlue: () => <Wrapper><ImageCornerBadge label='TOP' color='rgb(75,174,234)' /></Wrapper>,
  LongLabel: () => <Wrapper><ImageCornerBadge label='Предзаказ' color='hsla(240, 3%, 11%, 0.75)' /></Wrapper>,
  Short: () => <Wrapper><ImageCornerBadge label='−30%' color='rgb(69,72,75)' /></Wrapper>,
};
