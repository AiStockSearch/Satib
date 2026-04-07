import { useTheme } from '@shopify/restyle';
import React, { useCallback, useMemo } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppTextField } from '@/components/Molecules/AppTextField/AppTextField';
import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';

import { createMapsSelectWizardStyles } from './styles';
import type { MapsSelectWizardProps } from './types';
import { MapsSelectWizardMap } from './screen';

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
    [onSelectSuggestion, styles, suggestions],
  );

  return (
    <View style={styles.root} testID='listing-wizard-step1-root'>
      {/* Alias testID для консистентных e2e/smoke тестов (step-<index>-root). */}
      <View testID='listing-wizard-step-1-root' />
      <MapsSelectWizardMap
        markerLatitude={markerLatitude}
        markerLongitude={markerLongitude}
        onPickCoordinate={onMapPickCoordinate}
        onMyLocationPress={onMyLocationPress}
        markerAccessibilityHint={markerAccessibilityHint}
        myLocationAccessibilityLabel={myLocationAccessibilityLabel}
      />
      <View style={searchOverlayStyle}>
        <View style={styles.searchWrap}>
          <AppTextField
            value={searchQuery}
            onChangeText={onSearchQueryChange}
            placeholder={copy.searchPlaceholder}
            testID='listing-wizard-step1-search'
            inputProps={{ accessibilityLabel: copy.searchAccessibilityLabel }}
          />
        </View>
        {searchLoading ? (
          <ActivityIndicator accessibilityLabel='loading' testID='listing-wizard-step1-search-loading' />
        ) : null}
        {suggestions.length > 0 ? (
          <FlatList
            data={suggestions}
            keyExtractor={keyExtractor}
            renderItem={renderSuggestion}
            style={styles.suggestionsList}
            keyboardShouldPersistTaps='handled'
            testID='listing-wizard-step1-suggestions'
          />
        ) : null}
      </View>
    </View>
  );
}

