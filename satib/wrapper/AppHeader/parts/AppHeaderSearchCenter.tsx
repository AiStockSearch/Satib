import { SymbolView } from 'expo-symbols';
import React, { memo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ms, s, vs } from '@/utils/scale';
import { getPressedIconStyle } from '../AppHeader.utils';

const MENU_HIT_SLOP = ms(8);

export type AppHeaderSearchCenterProps = {
  searchQuery?: string;
  onChangeSearchQuery?: (value: string) => void;
  onSubmitSearchQuery?: (value: string) => void;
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
  buttonBorderColor: string;
  borderWidth: number;
  onFocus?: () => void;
  onBlur?: () => void;
  /** `home` — размеры/радиусы как в макете главной. */
  chromeLayout?: 'default' | 'home';
};

export const AppHeaderSearchCenter = memo(function AppHeaderSearchCenter({
  searchQuery,
  onChangeSearchQuery,
  onSubmitSearchQuery,
  placeholder,
  searchAccessibilityLabel,
  textColor,
  fieldBackgroundColor,
  placeholderColor,
  elevateOnListing,
  onPressMenu,
  onFocus,
  onBlur,
  menuAccessibilityLabel,
  searchInputTestID,
  searchMenuButtonTestID,
  buttonBorderColor,
  borderWidth,
  chromeLayout = 'default',
}: AppHeaderSearchCenterProps) {
  const showMenu = typeof onPressMenu === 'function';
  const isHome = chromeLayout === 'home';
  const ref = React.useRef<TextInput>(null);

  const dynamicStyles = React.useMemo(
    () =>
      StyleSheet.create({
        searchChrome: {
          backgroundColor: fieldBackgroundColor,
          borderColor: buttonBorderColor,
          borderWidth,
        },
        searchInnerRow: {
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: s(8),
        },
        searchInputText: {
          color: textColor,
        },
        menuHitBg: {
          backgroundColor: fieldBackgroundColor,
        },
      }),
    [borderWidth, buttonBorderColor, fieldBackgroundColor, textColor],
  );

  return (
    <View style={[styles.searchWrap, elevateOnListing && styles.searchOnTop]}>
      <View style={[styles.search, isHome && styles.searchHome, dynamicStyles.searchChrome]}>
        <View
          onTouchStart={() => {
            ref.current?.focus();
          }}
          style={dynamicStyles.searchInnerRow}
        >
          <SymbolView
            name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
            size={isHome ? 16 : 18}
            tintColor={placeholderColor}
          />
          <TextInput
            ref={ref}
            testID={searchInputTestID}
            value={searchQuery}
            onFocus={() => {
              onFocus?.();
              ref.current?.focus();
            }}
            onBlur={onBlur}
            onChangeText={onChangeSearchQuery}
            onSubmitEditing={event => {
              onSubmitSearchQuery?.(event.nativeEvent.text ?? searchQuery ?? '');
            }}
            placeholder={placeholder}
            placeholderTextColor={placeholderColor}
            autoCorrect={false}
            autoCapitalize='none'
            style={[styles.searchInput, isHome && styles.searchInputHome, dynamicStyles.searchInputText]}
            accessibilityLabel={searchAccessibilityLabel}
          />
        </View>

        {showMenu ? (
          <Pressable
            testID={searchMenuButtonTestID}
            accessibilityRole='button'
            accessibilityLabel={menuAccessibilityLabel}
            onPress={() => {
              onPressMenu?.();
              ref.current?.blur();
            }}
            hitSlop={MENU_HIT_SLOP}
            style={[styles.menuHit, dynamicStyles.menuHitBg]}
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
    position: 'relative',
    overflow: 'hidden',
  },
  searchOnTop: {
    zIndex: 2,
    flex: 1,
  },
  search: {
    height: vs(34),
    borderRadius: ms(12),
    paddingHorizontal: s(12),
    gap: s(8),
    position: 'relative',
    overflow: 'hidden',
  },
  searchHome: {
    borderRadius: ms(5),
  },
  searchInput: {
    flex: 1,
    fontSize: ms(14),
    lineHeight: ms(16),
    fontWeight: '600',
  },
  searchInputHome: {
    paddingLeft: s(4),
  },
  menuHit: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: s(34),
  },
});
