import { SymbolView } from 'expo-symbols';
import React, { memo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { getPressedIconStyle } from '../AppHeader.utils';
import { ms, s, vs } from '@/utils/scale';

const MENU_HIT_SLOP = ms(8);

export type AppHeaderSearchCenterProps = {
  searchQuery?: string;
  onChangeSearchQuery?: (value: string) => void;
  placeholder: string;
  searchAccessibilityLabel: string;
  textColor: string;
  fieldBackgroundColor: string;
  placeholderColor: string;
  elevateOnListing: boolean;
  onPressMenu?: () => void;
  menuAccessibilityLabel?: string;
  searchInputTestID?: string;
  searchMenuButtonTestID?: string;
};

export const AppHeaderSearchCenter = memo(function AppHeaderSearchCenter({
  searchQuery,
  onChangeSearchQuery,
  placeholder,
  searchAccessibilityLabel,
  textColor,
  fieldBackgroundColor,
  placeholderColor,
  elevateOnListing,
  onPressMenu,
  menuAccessibilityLabel,
  searchInputTestID,
  searchMenuButtonTestID,
}: AppHeaderSearchCenterProps) {
  const showMenu = typeof onPressMenu === 'function';

  return (
    <View style={[styles.searchWrap, elevateOnListing && styles.searchOnTop]}>
      <View style={[styles.search, { backgroundColor: fieldBackgroundColor }]}>
        <SymbolView
          name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
          size={18}
          tintColor={placeholderColor}
        />
        <TextInput
          testID={searchInputTestID}
          value={searchQuery}
          onChangeText={onChangeSearchQuery}
          placeholder={placeholder}
          placeholderTextColor={placeholderColor}
          autoCorrect={false}
          autoCapitalize='none'
          style={[styles.searchInput, { color: textColor }]}
          accessibilityLabel={searchAccessibilityLabel}
        />
        {showMenu ? (
          <Pressable
            testID={searchMenuButtonTestID}
            accessibilityRole='button'
            accessibilityLabel={menuAccessibilityLabel}
            onPress={onPressMenu}
            hitSlop={MENU_HIT_SLOP}
            style={styles.menuHit}
          >
            {({ pressed }) => (
              <SymbolView
                name={{ ios: 'line.3.horizontal', android: 'menu', web: 'menu' }}
                size={s(20)}
                tintColor={placeholderColor}
                style={getPressedIconStyle(pressed)}
              />
            )}
          </Pressable>
        ) : null}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  searchWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  searchOnTop: {
    zIndex: 2,
    flex: 1,
  },
  search: {
    height: vs(34),
    borderRadius: ms(12),
    paddingHorizontal: s(12),
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
    backgroundColor:'#ededed',
    borderWidth:1,
    borderColor:'#ededed',
  },
  searchInput: {
    flex: 1,
    height: vs(40),
    fontSize: ms(14),
    fontWeight: '500',
  },
  menuHit: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: s(4),
  },
});
