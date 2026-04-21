import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { getCtaButtonSizeTokens } from '@/components/Molecules/CtaButton/ctaButtonSizeTokens';

import type { AdvertisementScreenFilterBarProps } from './AdvertisementScreenFilterBar.types';
import { AppTextField } from '@/components/Molecules/AppTextField';
import { colors as colorsConstants } from '@/constants/Colors';

const HOME_TOOLBAR_BUTTON_SHAPE = getCtaButtonSizeTokens('m');

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: s(8),
      paddingHorizontal: s(10),
      marginTop: vs(4),
      marginBottom: vs(4),
      alignItems: 'stretch',
    },
    sortBtn: {
      flex: 1,
      height: HOME_TOOLBAR_BUTTON_SHAPE.height,
      borderRadius: HOME_TOOLBAR_BUTTON_SHAPE.borderRadius,
      borderWidth: 1,
      backgroundColor: colorsConstants.footerLink.background,
      borderColor: colorsConstants.footerLink.background,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: s(10),
      gap: s(6),
    },
    sortTextCol: {
      flex: 1,
    },
    sortTitle: {
      color: colorsConstants.footerLink.text,
      fontSize: ms(12),
      lineHeight: vs(12),
    },
    sortValue: {
      color: colorsConstants.mainColor.text,
      fontSize: ms(14),
      lineHeight: vs(16),
      marginTop: vs(1),
    },
    searchCol: {
      minWidth: 0,
      justifyContent: 'center',
    },
    searchInputWrap: {
      flexDirection: 'row',
      alignItems: 'center',
      height: HOME_TOOLBAR_BUTTON_SHAPE.height,
      borderRadius: HOME_TOOLBAR_BUTTON_SHAPE.borderRadius,
      borderWidth: 1,
      borderColor: colorsConstants.footerLink.background,
      backgroundColor: colorsConstants.footerLink.background,
      paddingLeft: s(6),
      paddingRight: s(6),
      gap: s(6),
    },
    searchInputWrapActive: {
      borderColor: colors.advertisementListItemTitleAccent,
    },
    searchInput: {
      flex: 1,
      minWidth: 0,
      paddingVertical: vs(8),
      fontSize: ms(14),
      lineHeight: vs(18),
      color: colorsConstants.mainColor.text,
    },
    modalTrigger: {
      width: s(36),
      height: s(36),
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: s(8),
    },
    expandedRow: {
      gap: s(4),
      position: 'relative' as const,
      width: '100%' as const,
    },
    expandedSearchOuter: {
      flex: 1,
      position: 'relative' as const,
      overflow: 'hidden',
      borderRadius: HOME_TOOLBAR_BUTTON_SHAPE.borderRadius,
      borderWidth: 1,
      borderColor: colorsConstants.footerLink.background,
      backgroundColor: colorsConstants.footerLink.background,
    },
    sortIconOnlyBtn: {
      width: 52,
      flex: 0,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: HOME_TOOLBAR_BUTTON_SHAPE.borderRadius,
    },
  });
}

export const AdvertisementScreenFilterBar = memo(function AdvertisementScreenFilterBar({
  sortSectionTitle,
  sortCurrentLabel,
  selectedSortId,
  onPressOpenSortModal,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  hasActiveSearch,
  onPressExpandSearchModal,
}: AdvertisementScreenFilterBarProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  const iconAccent = theme.colors.advertisementListItemTitleAccent;
  const [focused, setFocused] = useState(false);
  /** Отложенный сброс фокуса: иначе при blur + обновлении списка/пропсов родитель не успевает применить последний onChangeText — ветка с инпутом размонтируется при ещё пустом searchValue и текст «сбрасывается». */
  const blurClearTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelBlurCollapse = useCallback(() => {
    if (blurClearTimeoutRef.current != null) {
      clearTimeout(blurClearTimeoutRef.current);
      blurClearTimeoutRef.current = null;
    }
  }, []);

  const onFocus = useCallback(() => {
    cancelBlurCollapse();
    setFocused(true);
  }, [cancelBlurCollapse]);

  const onBlur = useCallback(() => {
    cancelBlurCollapse();
    blurClearTimeoutRef.current = setTimeout(() => {
      blurClearTimeoutRef.current = null;
      setFocused(false);
    }, 32);
  }, [cancelBlurCollapse]);

  useEffect(() => () => cancelBlurCollapse(), [cancelBlurCollapse]);

  const sortIconName = useMemo(() => {
    switch (selectedSortId) {
      case 'new':
        return 'sparkles';
      case 'old':
        return 'clock';
      case 'with-photo':
        return 'photo';
      case 'reset':
        return 'arrow.counterclockwise';
      default:
        return 'line.3.horizontal.decrease.circle';
    }
  }, [selectedSortId]);

  if (searchValue.length > 0 || focused) {
    return (
      <View style={[styles.row, styles.expandedRow]}>
        <View style={styles.expandedSearchOuter}>
          <AppTextField
            fakePlaceholder
            value={searchValue}
            onChangeText={onSearchChange}
            placeholder={searchPlaceholder}
            onFocus={onFocus}
            onBlur={onBlur}
            inputRowStyle={{
              backgroundColor: colorsConstants.mainColor.background,
              borderColor: colorsConstants.mainColor.background,
            }}
            leftAccessory={<SymbolView name='magnifyingglass' size={18} tintColor={iconAccent} />}
            rightAccessory={<Pressable
              onPress={() => {
                Keyboard.dismiss();
                onSearchChange('');
              }}
            >
              <SymbolView name='xmark' size={18} tintColor={iconAccent} />
            </Pressable>}
            placeholderTextColor={colorsConstants.footerLink.text}
            testID='advertisement-filter-search-input'
          />
        </View>
        <Pressable
          style={[styles.sortBtn, styles.sortIconOnlyBtn]}
          onPress={() => {
            Keyboard.dismiss();
            onPressOpenSortModal();
          }}
        >
          <SymbolView name={sortIconName as any} size={24} tintColor={iconAccent} />
        </Pressable>
      </View>
    );
  }


  return (
    <View style={styles.row}>
      <Pressable
        style={styles.sortBtn}
        onPress={() => {
          Keyboard.dismiss();
          onPressOpenSortModal();
        }}
        testID='advertisement-sort-open'
        accessibilityRole='button'
      >
        <View style={styles.sortTextCol}>
          <Typography weight='light' style={styles.sortTitle} numberOfLines={1}>
            {sortSectionTitle}
          </Typography>
          <Typography weight='medium' style={styles.sortValue} numberOfLines={1}>
            {sortCurrentLabel}
          </Typography>
        </View>
      </Pressable>

      <View style={[styles.searchInputWrap, hasActiveSearch ? styles.searchInputWrapActive : null]}>
        <Pressable
          style={styles.modalTrigger}
          onPress={() => {
            Keyboard.dismiss();
            onPressExpandSearchModal();
          }}
          testID='advertisement-search-modal-trigger'
          accessibilityRole='button'
        >
          <SymbolView name='magnifyingglass' size={18} tintColor={iconAccent} />
        </Pressable>
      </View>
    </View>
  );
});
