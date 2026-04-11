import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';
import { useTheme } from '@shopify/restyle';
import type { AppRestyleTheme } from '@/theme';
import { APP_HEADER_ROW_HEIGHT } from '@/wrapper/AppHeader/AppHeader.constants';
import type { AppHeaderProps, AppHeaderVariant } from '@/wrapper/AppHeader/AppHeader.types';
import { useAppHeaderTheme } from '@/wrapper/AppHeader/useAppHeaderTheme';
import { AppHeaderLeftBack } from '@/wrapper/AppHeader/parts/AppHeaderLeftBack';
import { AppHeaderRightActions } from '@/wrapper/AppHeader/parts/AppHeaderRightActions';
import { AppHeaderSearchCenter } from '@/wrapper/AppHeader/parts/AppHeaderSearchCenter';
import { AppHeaderShell } from '@/wrapper/AppHeader/parts/AppHeaderShell';
import { AppHeaderTitleDefaultCenter, AppHeaderTitleDefaultLeft } from '@/wrapper/AppHeader/parts/AppHeaderTitleDefaultCenter';
import { AppHeaderTitleListingCenter } from '@/wrapper/AppHeader/parts/AppHeaderTitleListingCenter';
import { s, vs } from '@/utils/scale';
function useAppHeaderChromeColors(variant: AppHeaderVariant) {
  const { colors } = useTheme<AppRestyleTheme>();
  const header = useAppHeaderTheme();
  switch (variant) {
    case 'light':
    case 'listing':
      return {
        backgroundColor: header.defaultShellBg,
        borderBottom: header.borderBottom,
        textColor: colors.foregroundRegular,
        buttonBorderColor: colors.borderSubtle,
        buttonTint: colors.foregroundRegular,
        buttonBg: header.searchFieldBg,
        buttonBgTint: colors.foregroundSubdued,
      };
    case 'transparent':
      return {
        backgroundColor: header.defaultShellBg,
        borderBottom: header.borderBottom,
        textColor: colors.foregroundRegular,
        buttonBorderColor: colors.borderSubtle,
        buttonTint: colors.foregroundRegular,
        buttonBg: header.searchFieldBg,
        buttonBgTint: colors.foregroundSubdued,
      };
    default:
      return {
        backgroundColor: 'transparent',
        borderBottom: header.borderBottom,
        textColor: colors.foregroundRegular,
        buttonColor: colors.headerChromeGlyphOnPill,
        buttonTint: colors.headerChromeGlyphOnPill,
        buttonBg: colors.headerChromeGlyphOnPill,
        buttonBgTint: colors.headerChromeGlyphOnPill,
      };
  }
}

export const AppHeader = memo(function AppHeader({
  mode = 'title',
  variant = 'light',
  title,
  onPressTitle,
  titlePressAccessibilityLabel,
  titlePressTestID,
  titleTestID,
  canGoBack = false,
  backButtonTestID,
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
  searchChromeLayout = 'default',
  goBack = false,
  description,
  withoutInsets,
  backgroundColor: shellBackgroundOverride,
  actionGlyphTint,
}: AppHeaderProps) {
  const { i18n } = useLingui();
  const insets = useSafeAreaInsets();
  const chrome = useAppHeaderChromeColors(variant);
  const { borderBottom, buttonBorderColor, buttonTint, buttonBg } = chrome;
  const backgroundColor = shellBackgroundOverride ?? chrome.backgroundColor;
  const resolvedGlyphTint = actionGlyphTint ?? buttonTint;

  const backAccessibilityLabel = i18n._(t`Назад`);
  const searchAccessibilityLabel = i18n._(t`Поиск`);
  const resolvedSearchPlaceholder = searchPlaceholder ?? i18n._(t`Поиск...`);
  const resolvedSearchMenuA11y = searchMenuAccessibilityLabel ?? i18n._(t`Меню`);
  const titleCentered = mode === 'title';
  const isHomeSearchChrome = mode === 'search' && searchChromeLayout === 'home';
  const searchRowHeight = isHomeSearchChrome ? vs(40) : APP_HEADER_ROW_HEIGHT;



  if (mode === 'title' && variant === 'light' && !canGoBack) {
    return (
      <AppHeaderShell
        paddingTop={withoutInsets ? 0 : insets.top}
        borderWidth={0}
        borderColor='transparent'
        borderStyle='solid'
        backgroundColor={backgroundColor}
        testID={testID}
      >
        <View style={[styles.row]}>
          <AppHeaderTitleDefaultLeft
            title={title} textColor={resolvedGlyphTint} />
        </View>
      </AppHeaderShell>
    )
  }
  if (mode === 'search') {
    return (
      <AppHeaderShell
        paddingTop={withoutInsets ? 0 : insets.top}
        testID={testID}
        borderWidth={0}
        borderColor={borderBottom}
        borderStyle='solid'
        backgroundColor={backgroundColor}
      >
        <View
          style={[
            styles.row,
            styles.rowSearch,
            isHomeSearchChrome && styles.rowSearchHome,
            {
              height: searchRowHeight,
            },
          ]}
        >
          {goBack && <AppHeaderLeftBack
            canGoBack={canGoBack}
            onPressBack={onPressBack}
            backButtonTestID={backButtonTestID}
            backAccessibilityLabel={backAccessibilityLabel}
            backgroundColor={buttonBg}
            chevronTint={resolvedGlyphTint}
            buttonBorderColor={buttonBorderColor ?? 'red'}
            borderWidth={1}
            elevateOnListing={false}
          />}
          <AppHeaderSearchCenter
            searchQuery={searchQuery}
            onChangeSearchQuery={onChangeSearchQuery}
            placeholder={resolvedSearchPlaceholder}
            searchAccessibilityLabel={searchAccessibilityLabel}
            textColor={buttonTint}
            fieldBackgroundColor={buttonBg}
            placeholderColor={buttonTint}
            elevateOnListing={false}
            onPressMenu={onPressSearchMenu}
            menuAccessibilityLabel={resolvedSearchMenuA11y}
            searchInputTestID={searchInputTestID}
            searchMenuButtonTestID={searchMenuButtonTestID}
            chromeLayout={searchChromeLayout === 'home' ? 'home' : 'default'}
            buttonBorderColor={buttonBorderColor ?? 'red'}
            borderWidth={1}
          />
          <AppHeaderRightActions
            actions={rightActions}
            elevateOnListing={false}
            iconTint={resolvedGlyphTint}
            pinTrailing={titleCentered}
            actionTileBackgroundColor={buttonBg}
            chromeLayout={searchChromeLayout === 'home' ? 'home' : 'default'}
            buttonBorderColor={buttonBorderColor ?? 'red'}
            borderWidth={1}
          />
        </View>
      </AppHeaderShell>
    );
  }

  return (
    <AppHeaderShell
      paddingTop={insets.top}
      borderWidth={0}
      borderColor={borderBottom}
      borderStyle='solid'
      testID={testID}
      backgroundColor={backgroundColor}
    >
      <View style={[styles.row, titleCentered && styles.rowTitleOverlay]}>
        <AppHeaderLeftBack
          canGoBack={canGoBack}
          onPressBack={onPressBack}
          backButtonTestID={backButtonTestID}
          backAccessibilityLabel={backAccessibilityLabel}
          chevronTint={resolvedGlyphTint}
          elevateOnListing={false}
          backgroundColor={buttonBg}
          buttonBorderColor={buttonBorderColor ?? 'red'}
          borderWidth={1}
        />
        <View
          style={{
            flex: 1,
            zIndex: onPressTitle || description?.trim() ? 2 : -1,
            position: 'absolute',
            top: 0,
            left: 80,
            right: 80,
            bottom: 0,
          }}
        >
          {titleCentered && (onPressTitle || description?.trim()) ? (
            <AppHeaderTitleListingCenter
              title={title}
              textColor={buttonTint}
              description={description}
              descriptionColor={buttonTint}
              onPressTitle={onPressTitle}
              titlePressAccessibilityLabel={titlePressAccessibilityLabel}
              titlePressTestID={titlePressTestID}
            />
          ) : (
            <View style={{ flex: 1 }}>
              <AppHeaderTitleDefaultCenter title={title} textColor={buttonTint} testID={titleTestID} />
            </View>
          )}
        </View>
        <View style={{ flex: 1 }} pointerEvents={onPressTitle ? 'box-none' : 'auto'} />
        <AppHeaderRightActions
          actions={rightActions}
          iconTint={resolvedGlyphTint}
          elevateOnListing={false}
          pinTrailing={titleCentered}
          actionTileBackgroundColor={buttonBg}
          buttonBorderColor={buttonBorderColor ?? 'red'}
          borderWidth={1}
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
