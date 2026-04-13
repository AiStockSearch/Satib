import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import React, { useCallback, useMemo } from 'react';
import { ActivityIndicator, FlatList, Keyboard, Pressable, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';

import { MapsSelectWizardMap } from './screen';
import { createMapsSelectWizardStyles } from './styles';
import type { MapsSelectWizardProps } from './types';

export function MapsSelectWizard({
  searchQuery,
  onSearchQueryChange,
  suggestions,
  searchLoading,
  onSelectSuggestion,
  markerLatitude,
  markerLongitude,
  onMapPickCoordinate,
  onMyLocationPress,
  copy,
  markerAccessibilityHint,
  myLocationAccessibilityLabel,
}: MapsSelectWizardProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createMapsSelectWizardStyles(theme.colors), [theme.colors]);
  const insets = useSafeAreaInsets();
  const searchOverlayStyle = useMemo(
    () => [styles.searchOverlay, { top: vs(10) }],
    [insets.top, styles.searchOverlay],
  );
  const keyExtractor = useCallback((item: { id: string }) => item.id, []);

  const renderSuggestion = useCallback(
    ({ item }: { item: (typeof suggestions)[number] }) => (
      <Pressable
        accessibilityRole='button'
        onPress={() => onSelectSuggestion(item)}
        style={styles.suggestionRow}
        testID={`listing-wizard-step1-suggestion-${item.id}`}
      >
        <Text style={styles.suggestionPrimary}>{item.primaryText}</Text>
        {item.secondaryText ? <Text style={styles.suggestionSecondary}>{item.secondaryText}</Text> : null}
      </Pressable>
    ),
    [i18n.locale, onSelectSuggestion, styles],
  );

  return (
    <View style={styles.root} testID='listing-wizard-step1-root'>
      <View testID='listing-wizard-step-1-root' />
      <MapsSelectWizardMap
        markerLatitude={markerLatitude}
        markerLongitude={markerLongitude}
        onPickCoordinate={onMapPickCoordinate}
        onMyLocationPress={onMyLocationPress}
        markerAccessibilityHint={markerAccessibilityHint}
        myLocationAccessibilityLabel={myLocationAccessibilityLabel}
        mapTestID='listing-wizard-step1-map-shell'
        topOverlay={
          <View style={searchOverlayStyle}>
            <View style={styles.searchWrap}>
              <View testID='listing-wizard-step1-search' style={styles.searchFieldWrap}>
                <TextInput
                  value={searchQuery}
                  onChangeText={onSearchQueryChange}
                  numberOfLines={3}
                  multiline={true}
                  placeholder={copy.searchPlaceholder}
                  placeholderTextColor={theme.colors.mapPickerTextSecondary}
                  testID='listing-wizard-step1-search.input'
                  accessibilityLabel={copy.searchAccessibilityLabel}
                  style={styles.searchInput}
                  onBlur={() => Keyboard.dismiss()}
                />
              </View>
            </View>
            {searchLoading ? (
              <ActivityIndicator accessibilityLabel='loading' testID='listing-wizard-step1-search-loading' />
            ) : null}
            {suggestions.length > 0 ? (
              <FlatList
                data={suggestions}
                extraData={i18n.locale}
                keyExtractor={keyExtractor}
                renderItem={renderSuggestion}
                style={styles.suggestionsList}
                keyboardShouldPersistTaps='handled'
                testID='listing-wizard-step1-suggestions'
              />
            ) : null}
          </View>
        }
      />
    </View>
  );
}

