/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { ImageCornerBadge } from './ImageCornerBadge';

const L = appRestyleThemeLight.colors;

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
  NewGreen: () => (
    <Wrapper>
      <ImageCornerBadge label='NEW' color={L.foregroundSuccess} />
    </Wrapper>
  ),
  SaleRed: () => (
    <Wrapper>
      <ImageCornerBadge label='SALE' color={L.errorPrimary} />
    </Wrapper>
  ),
  TopBlue: () => (
    <Wrapper>
      <ImageCornerBadge label='TOP' color={L.highlightPrimary} />
    </Wrapper>
  ),
  LongLabel: () => (
    <Wrapper>
      <ImageCornerBadge label='Предзаказ' color={L.foregroundRegular} />
    </Wrapper>
  ),
  Short: () => (
    <Wrapper>
      <ImageCornerBadge label='−30%' color={L.foregroundRegular} />
    </Wrapper>
  ),
};
