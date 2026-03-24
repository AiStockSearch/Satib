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
import { s } from '@/utils/scale';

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
  goBack = false,
  description,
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
  const chevronTint = isListing ? theme.tint : theme.text;

  if (mode === 'title' && variant === 'default' && !canGoBack) {
    return (
      <AppHeaderShell
        paddingTop={withoutInsets ? 0 : insets.top}
        borderBottomColor={'transparent'}
        backgroundColor={'transparent'}
        testID={testID}
      >
        <View style={[styles.row, { justifyContent: 'flex-start' }]}>
          <AppHeaderTitleDefaultLeft
            title={title} textColor={theme.text} />
        </View>
      </AppHeaderShell>
    )
  }
  if (mode === 'search') {
    const resolvedSearchFieldBg = searchFieldBackgroundColor ?? theme.searchFieldBg;
    const resolvedSearchChrome = searchChromeColor ?? theme.searchPlaceholder;
    const resolvedSearchTileBg =
      searchRightActionTileBackgroundColor ?? searchFieldBackgroundColor ?? theme.searchFieldBg;

    return (
      <AppHeaderShell
        paddingTop={withoutInsets ? 0 : insets.top}
        borderBottomColor={'transparent'}
        backgroundColor={undefined}
        testID={testID}
      >
        <View style={[styles.row, styles.rowSearch]}>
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
            textColor={theme.text}
            fieldBackgroundColor={resolvedSearchFieldBg}
            placeholderColor={resolvedSearchChrome}
            elevateOnListing={isListing}
            onPressMenu={onPressSearchMenu}
            menuAccessibilityLabel={resolvedSearchMenuA11y}
            searchInputTestID={searchInputTestID}
            searchMenuButtonTestID={searchMenuButtonTestID}
          />
          <AppHeaderRightActions
            actions={rightActions}
            iconTint={theme.text}
            elevateOnListing={isListing}
            pinTrailing={titleCentered}
            actionTileBackgroundColor={resolvedSearchTileBg}
          />
        </View>
      </AppHeaderShell>
    );
  }

  return (
    <AppHeaderShell
      paddingTop={insets.top}
      borderBottomColor={theme.borderBottom}
      backgroundColor={isListing ? theme.listingHeaderBg : undefined}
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
              textColor={theme.text}
              description={description}
              descriptionColor={theme.searchPlaceholder}
            />
          ) : (
            <AppHeaderTitleDefaultCenter title={title} textColor={theme.text} />
          )}
        </View>
        <View style={{flex:1}}/>
        <AppHeaderRightActions
          actions={rightActions}
          iconTint={theme.text}
          elevateOnListing={isListing}
          pinTrailing={titleCentered}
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
});
