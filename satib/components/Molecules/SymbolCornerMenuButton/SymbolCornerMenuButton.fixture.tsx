/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { SymbolCornerMenuButton } from './SymbolCornerMenuButton';

const L = appRestyleThemeLight.colors;

export default {
  Default: () => (
    <SymbolCornerMenuButton testID='cosmos-symbol-corner-menu' onPress={() => undefined} />
  ),
  OnDark: () => (
    <View style={{ backgroundColor: L.notificationCardShadow, padding: 24 }}>
      <SymbolCornerMenuButton testID='cosmos-symbol-corner-dark' onPress={() => undefined} />
    </View>
  ),
  OnLight: () => (
    <View style={{ backgroundColor: L.settingsScreenCanvas, padding: 24 }}>
      <SymbolCornerMenuButton testID='cosmos-symbol-corner-light' onPress={() => undefined} />
    </View>
  ),
  Tight: () => (
    <View style={{ width: 40, height: 40 }}>
      <SymbolCornerMenuButton testID='cosmos-symbol-corner-tight' onPress={() => undefined} />
    </View>
  ),
  Padded: () => (
    <View style={{ padding: 40, alignItems: 'flex-start' }}>
      <SymbolCornerMenuButton testID='cosmos-symbol-corner-padded' onPress={() => undefined} />
    </View>
  ),
};
