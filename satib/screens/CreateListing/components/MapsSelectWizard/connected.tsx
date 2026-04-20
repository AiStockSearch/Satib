import type { AddressSearchSuggestion } from '@/features/listing-wizard';
import { colors as colorsConstants } from '@/constants/Colors';
import type { AppRestyleTheme } from '@/theme';
import { ms, vs } from '@/utils/scale';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';
import { AddressModal } from './AddressModal';
import { MapsSelectWizardMap } from './screen';
import { createMapsSelectWizardStyles } from './styles';
import type { MapsSelectWizardProps } from './types';

const ChevronRightSvg = `
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const suggestionKeyExtractor = (item: AddressSearchSuggestion) => item.id;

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
  onApplyManualAddress: _onApplyManualAddress,
  addressForm,
  onSubmitManualAddressToMap,
  manualAddressSubmitLoading,
  manualAddressSubmitError,
  onClearManualAddressMapSubmitError,
  copy,
  markerAccessibilityHint,
  myLocationAccessibilityLabel,
}: MapsSelectWizardProps) {
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createMapsSelectWizardStyles(theme.colors), [theme.colors]);
  const insets = useSafeAreaInsets();
  const searchOverlayStyle = useMemo(
    () => [styles.searchOverlay, { top: vs(10) }],
    [insets.top, styles.searchOverlay],
  );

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
    [onSelectSuggestion, styles],
  );

  const openAddressModal = useCallback(() => {
    onClearManualAddressMapSubmitError();
    setAddressModalOpen(true);
  }, [onClearManualAddressMapSubmitError]);

  const closeAddressModal = useCallback(() => {
    setAddressModalOpen(false);
  }, []);

  return (
    <View style={{ flex: 1, position: 'relative' }}>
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
                <Pressable
                  accessibilityRole='button'
                  accessibilityLabel={copy.openAddressEditorAccessibilityLabel}
                  hitSlop={8}
                  onPress={openAddressModal}
                  style={({ pressed }) => [
                    styles.addressOpenBtn,
                    { opacity: pressed ? 0.85 : 1 },
                  ]}
                  testID='listing-wizard-step1-address-open'
                >
                  <SvgXml
                    xml={ChevronRightSvg}
                    width={ms(24)}
                    height={ms(24)}
                    color={colorsConstants.mainColor.text}
                  />
                </Pressable>
              </View>
              {searchLoading ? (
                <ActivityIndicator accessibilityLabel='loading' testID='listing-wizard-step1-search-loading' />
              ) : null}
              {suggestions.length > 0 ? (
                <FlatList
                  data={suggestions}
                  extraData={i18n.locale}
                  keyExtractor={suggestionKeyExtractor}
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
      {addressModalOpen ? (
        <AddressModal
          copy={copy}
          initialForm={addressForm}
          submitting={manualAddressSubmitLoading}
          submitError={manualAddressSubmitError}
          onClearSubmitError={onClearManualAddressMapSubmitError}
          onSubmitToMap={onSubmitManualAddressToMap}
          onClose={closeAddressModal}
        />
      ) : null}
    </View>
  );
}
