import { colors as colorConstants } from '@/constants/Colors';
import type { AppRestyleTheme } from '@/theme';
import { ms, vs } from '@/utils/scale';
import { useTheme } from '@shopify/restyle';
import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Keyboard, Pressable, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';
import {
  AddressModal,
  buildAddressModalFieldOrder,
  getAddressModalFieldValue,
  type AddressModalFieldId,
} from './AddressModal';
import { MapsSelectWizardMap } from './screen';
import { createMapsSelectWizardStyles } from './styles';
import type { MapsSelectWizardProps } from './types';

const ChevronRightSvg = `
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const CHIP_LABEL_BY_FIELD: Record<AddressModalFieldId, keyof MapsSelectWizardProps['copy']> = {
  region: 'addressFieldRegion',
  city: 'addressFieldCity',
  district: 'addressFieldDistrict',
  street: 'addressFieldStreet',
  house: 'addressFieldHouse',
  postal: 'addressFieldPostal',
};

export function MapsSelectWizard({
  searchQuery,
  onSearchQueryChange,
  suggestions: _suggestions,
  searchLoading,
  onSelectSuggestion: _onSelectSuggestion,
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
  const [addressModalInitialFocus, setAddressModalInitialFocus] = useState<AddressModalFieldId | null>(null);
  const [addressModalSession, setAddressModalSession] = useState(0);
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createMapsSelectWizardStyles(theme.colors), [theme.colors]);
  const insets = useSafeAreaInsets();
  const searchOverlayStyle = useMemo(
    () => [styles.searchOverlay, { top: vs(10) }],
    [insets.top, styles.searchOverlay],
  );

  const chipFieldOrder = useMemo(() => buildAddressModalFieldOrder(addressForm), [addressForm]);

  const openAddressModal = useCallback(
    (initialFocus: AddressModalFieldId | null = null) => {
      Keyboard.dismiss();
      onClearManualAddressMapSubmitError();
      setAddressModalInitialFocus(initialFocus);
      setAddressModalSession((n) => n + 1);
      setAddressModalOpen(true);
    },
    [onClearManualAddressMapSubmitError],
  );

  const closeAddressModal = useCallback(() => {
    setAddressModalOpen(false);
    setAddressModalInitialFocus(null);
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
                  onPress={() => openAddressModal(null)}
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
                    color={colorConstants.mainColor.text}
                  />
                </Pressable>
              </View>
              <View style={styles.addressChipsRow} testID='listing-wizard-step1-address-chips'>
                {chipFieldOrder.map((fieldId) => {
                  const raw = getAddressModalFieldValue(addressForm, fieldId).trim();
                  const display = raw.length > 0 ? raw : '—';
                  const labelKey = CHIP_LABEL_BY_FIELD[fieldId];
                  const label = copy[labelKey];
                  return (
                    <Pressable
                      key={fieldId}
                      accessibilityRole='button'
                      accessibilityLabel={`${label}: ${display}`}
                      onPress={() => openAddressModal(fieldId)}
                      style={({ pressed }) => [styles.addressChip, { opacity: pressed ? 0.88 : 1 }]}
                      testID={`listing-wizard-step1-address-chip-${fieldId}`}
                    >
                      <Text style={styles.addressChipLabel}>{label}</Text>
                      <Text style={styles.addressChipValue} numberOfLines={1}>
                        {display}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              {searchLoading ? (
                <ActivityIndicator accessibilityLabel='loading' testID='listing-wizard-step1-search-loading' />
              ) : null}
            </View>
          }
        />
      </View>
      {addressModalOpen ? (
        <AddressModal
          key={addressModalSession}
          copy={copy}
          initialForm={addressForm}
          initialFocusField={addressModalInitialFocus}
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
