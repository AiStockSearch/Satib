import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';

import { APP_HEADER_ROW_HEIGHT } from '@/wrapper/AppHeader/AppHeader.constants';
import type { AppHeaderProps } from '@/wrapper/AppHeader/AppHeader.types';
import { useAppHeaderTheme } from '@/wrapper/AppHeader/useAppHeaderTheme';
import { AppHeaderLeftBack } from '@/wrapper/AppHeader/parts/AppHeaderLeftBack';
import { AppHeaderRightActions } from '@/wrapper/AppHeader/parts/AppHeaderRightActions';
import { AppHeaderSearchCenter } from '@/wrapper/AppHeader/parts/AppHeaderSearchCenter';
import { AppHeaderShell } from '@/wrapper/AppHeader/parts/AppHeaderShell';
import { AppHeaderTitleDefaultCenter, AppHeaderTitleDefaultLeft } from '@/wrapper/AppHeader/parts/AppHeaderTitleDefaultCenter';
import { AppHeaderTitleListingCenter } from '@/wrapper/AppHeader/parts/AppHeaderTitleListingCenter';
import { s, vs } from '@/utils/scale';

function normalizeColor(input?: string): string {
  return (input ?? '').trim().toLowerCase();
}

function isLightBackgroundColor(input?: string): boolean {
  const color = normalizeColor(input);
  if (!color) return false;

  const lightNamed = new Set(['#fff', '#ffffff', 'white', 'transparent']);
  if (lightNamed.has(color)) return true;

  const hex8Match = color.match(/^#([0-9a-f]{8})$/i);
  if (hex8Match) {
    const hex = hex8Match[1].slice(0, 6);
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance >= 0.72;
  }

  const hexMatch = color.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hexMatch) {
    const hex = hexMatch[1];
    const expanded = hex.length === 3 ? hex.split('').map((c) => `${c}${c}`).join('') : hex;
    const r = parseInt(expanded.slice(0, 2), 16);
    const g = parseInt(expanded.slice(2, 4), 16);
    const b = parseInt(expanded.slice(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance >= 0.72;
  }

  const rgbMatch = color.match(/^rgba?\(([^)]+)\)$/);
  if (rgbMatch) {
    const parts = rgbMatch[1].split(',').map((p) => Number(p.trim()));
    const [r = 0, g = 0, b = 0, a = 1] = parts;
    const alpha = Number.isFinite(a) ? Math.min(1, Math.max(0, a)) : 1;
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    const effective = luminance * alpha + 1 * (1 - alpha);
    return effective >= 0.72;
  }

  const hslMatch = color.match(/^hsla?\(\s*([0-9.]+)\s*,\s*([0-9.]+)%\s*,\s*([0-9.]+)%/i);
  if (hslMatch) {
    const l = Number(hslMatch[3]) / 100;
    return l >= 0.78;
  }

  return false;
}

export const AppHeader = memo(function AppHeader({
  mode = 'title',
  variant = 'default',
  title,
  canGoBack = false,
  onPressBack,
  rightActions = [],
  searchQuery,
  onChangeSearchQuery,
  searchPlaceholder,
  onPressSearchMenu,
  searchMenuAccessibilityLabel,
  testID,
  searchInputTestID,
  searchMenuButtonTestID,
  searchFieldBackgroundColor,
  searchChromeColor,
  searchRightActionTileBackgroundColor,
  searchChromeLayout = 'default',
  goBack = false,
  description,
  backgroundColor,
  withoutInsets,
}: AppHeaderProps) {
  const { i18n } = useLingui();
  const insets = useSafeAreaInsets();
  const theme = useAppHeaderTheme();

  const backAccessibilityLabel = i18n._(t`Назад`);
  const searchAccessibilityLabel = i18n._(t`Поиск`);
  const resolvedSearchPlaceholder = searchPlaceholder ?? i18n._(t`Поиск...`);
  const resolvedSearchMenuA11y = searchMenuAccessibilityLabel ?? i18n._(t`Меню`);

  const isListing = variant === 'listing';
  const titleCentered = mode === 'title' && isListing;
  const resolvedShellBg = backgroundColor ?? (isListing ? theme.listingHeaderBg : theme.defaultShellBg);
  const isLightBg = isLightBackgroundColor(resolvedShellBg);
  /** Текст заголовка / поля поиска (текущая Restyle-схема). */
  const headerContentColor = theme.text;
  /** Кнопки на светлых «плитках» (назад, экшены справа) — тёмный глиф на белой плитке. */
  const chromeIconTint = theme.chromeGlyphOnPill;
  const chevronTint = isListing && !isLightBg ? theme.tint : chromeIconTint;
  const secondaryOnHeader = theme.secondaryLabel;
  const rightActionTileBg = isLightBg ? theme.searchFieldBg : undefined;
  const isHomeSearchChrome = mode === 'search' && searchChromeLayout === 'home';
  const searchRowHeight = isHomeSearchChrome ? vs(40) : APP_HEADER_ROW_HEIGHT;
  const rightActionsIconTint = isHomeSearchChrome ? headerContentColor : chromeIconTint;

  if (mode === 'title' && variant === 'default' && !canGoBack) {
    return (
      <AppHeaderShell
        paddingTop={withoutInsets ? 0 : insets.top}
        borderBottomColor={'transparent'}
        backgroundColor={resolvedShellBg}
        testID={testID}
      >
        <View style={[styles.row, { justifyContent: 'flex-start' }]}>
          <AppHeaderTitleDefaultLeft
            title={title} textColor={headerContentColor} />
        </View>
      </AppHeaderShell>
    )
  }
  if (mode === 'search') {
    const resolvedSearchFieldBg = searchFieldBackgroundColor ?? theme.searchFieldBg;
    const resolvedSearchChrome = searchChromeColor ?? (isLightBg ? secondaryOnHeader : theme.searchPlaceholder);
    const resolvedSearchTileBg =
      searchRightActionTileBackgroundColor ??
      searchFieldBackgroundColor ??
      rightActionTileBg ??
      theme.searchFieldBg;

    return (
      <AppHeaderShell
        paddingTop={withoutInsets ? 0 : insets.top}
        borderBottomColor={'transparent'}
        backgroundColor={resolvedShellBg}
        testID={testID}
      >
        <View
          style={[
            styles.row,
            styles.rowSearch,
            isHomeSearchChrome && styles.rowSearchHome,
            { height: searchRowHeight },
          ]}
        >
          {goBack && <AppHeaderLeftBack
            canGoBack={canGoBack}
            onPressBack={onPressBack}
            backAccessibilityLabel={backAccessibilityLabel}
            useListingBackStyle={isListing}
            listingBackBg={theme.listingBackBg}
            chevronTint={chevronTint}
            elevateOnListing={isListing}
          />}
          <AppHeaderSearchCenter
            searchQuery={searchQuery}
            onChangeSearchQuery={onChangeSearchQuery}
            placeholder={resolvedSearchPlaceholder}
            searchAccessibilityLabel={searchAccessibilityLabel}
            textColor={headerContentColor}
            fieldBackgroundColor={resolvedSearchFieldBg}
            placeholderColor={resolvedSearchChrome}
            elevateOnListing={isListing}
            onPressMenu={onPressSearchMenu}
            menuAccessibilityLabel={resolvedSearchMenuA11y}
            searchInputTestID={searchInputTestID}
            searchMenuButtonTestID={searchMenuButtonTestID}
            chromeLayout={searchChromeLayout === 'home' ? 'home' : 'default'}
          />
          <AppHeaderRightActions
            actions={rightActions}
            iconTint={rightActionsIconTint}
            elevateOnListing={isListing}
            pinTrailing={titleCentered}
            actionTileBackgroundColor={resolvedSearchTileBg}
            chromeLayout={searchChromeLayout === 'home' ? 'home' : 'default'}
          />
        </View>
      </AppHeaderShell>
    );
  }

  return (
    <AppHeaderShell
      paddingTop={insets.top}
      borderBottomColor={theme.borderBottom}
      backgroundColor={resolvedShellBg}
      testID={testID}
    >
      <View style={[styles.row, titleCentered && styles.rowTitleOverlay]}>
        <AppHeaderLeftBack
          canGoBack={canGoBack}
          onPressBack={onPressBack}
          backAccessibilityLabel={backAccessibilityLabel}
          useListingBackStyle={isListing}
          listingBackBg={theme.listingBackBg}
          chevronTint={chevronTint}
          elevateOnListing={isListing}
        />
        <View style={{ flex: 1,zIndex:-1,  position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
          {titleCentered ? (
            <AppHeaderTitleListingCenter
              title={title}
              textColor={headerContentColor}
              description={description}
              descriptionColor={secondaryOnHeader}
            />
          ) : (
            <AppHeaderTitleDefaultCenter title={title} textColor={headerContentColor} />
          )}
        </View>
        <View style={{flex:1}}/>
        <AppHeaderRightActions
          actions={rightActions}
          iconTint={chromeIconTint}
          elevateOnListing={isListing}
          pinTrailing={titleCentered}
          actionTileBackgroundColor={rightActionTileBg}
        />
      </View>
    </AppHeaderShell>
  );
});

const styles = StyleSheet.create({
  row: {
    height: APP_HEADER_ROW_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: s(12),
  },
  rowTitleOverlay: {
    position: 'relative',
  },
  rowSearch: {
    gap: s(8),
  },
  rowSearchHome: {
    paddingHorizontal: s(16),
    gap: s(5),
  },
});
