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
  /** `home` — размеры/радиусы как в макете главной. */
  chromeLayout?: 'default' | 'home';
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
  chromeLayout = 'default',
}: AppHeaderSearchCenterProps) {
  const showMenu = typeof onPressMenu === 'function';
  const isHome = chromeLayout === 'home';

  return (
    <View style={[styles.searchWrap, elevateOnListing && styles.searchOnTop]}>
      <View
        style={[
          styles.search,
          isHome && styles.searchHome,
          { backgroundColor: fieldBackgroundColor },
        ]}
      >
        <SymbolView
          name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
          size={isHome ? 16 : 18}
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
          style={[
            styles.searchInput,
            isHome && styles.searchInputHome,
            { color: textColor },
          ]}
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
                size={isHome ? s(24) : s(20)}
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
    backgroundColor: '#ededed',
    borderWidth: 1,
    borderColor: '#ededed',
  },
  searchHome: {
    height: vs(40),
    borderRadius: ms(5),
    paddingHorizontal: s(12),
    gap: s(8),
    borderWidth: 0,
  },
  searchInput: {
    flex: 1,
    height: vs(40),
    fontSize: ms(14),
    fontWeight: '500',
  },
  searchInputHome: {
    fontWeight: '400',
    lineHeight: vs(22),
    paddingVertical: 0,
    margin: 0,
    height: vs(40),
  },
  menuHit: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: s(4),
  },
});
