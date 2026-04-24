import { AppTextField } from '@/components/Molecules/AppTextField';
import { colors as colorConstants } from '@/constants/Colors';
import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';
import { useTheme } from '@shopify/restyle';
import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Keyboard, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';
import {
  AddressModal,
  type AddressModalFieldId
} from './AddressModal';
import { MapsSelectWizardMap } from './screen';
import { createMapsSelectWizardStyles } from './styles';
import type { MapsSelectWizardProps } from './types';

const mapFilterSvg =`
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" fill="#000000" height="800px" width="800px" version="1.1" id="Layer_1" viewBox="0 0 512 512" xml:space="preserve">
  <path d="M480.159,45.81H31.841C14.284,45.81,0,60.093,0,77.65v37.472c0,17.557,14.284,31.841,31.841,31.841h14.907L211.305,311.52    v144.056c0,4.293,2.586,8.163,6.552,9.806c1.313,0.543,2.692,0.808,4.059,0.808c2.763,0,5.478-1.078,7.508-3.109l68.559-68.56    c1.99-1.991,3.109-4.69,3.109-7.505v-75.498l164.554-164.555h14.514c17.557,0,31.841-14.284,31.841-31.841V77.65    C512,60.093,497.716,45.81,480.159,45.81z M282.968,299.621c-2.096,2.096-3.128,4.85-3.104,7.597v75.404l-47.332,47.332V307.156    c0.007-2.727-1.027-5.455-3.107-7.536L76.768,146.963h358.857L282.968,299.621z M490.773,115.122    c0,5.852-4.761,10.614-10.614,10.614H31.841c-5.852,0-10.614-4.761-10.614-10.614V77.65c0-5.852,4.761-10.614,10.614-10.614    h448.319c5.852,0,10.614,4.761,10.614,10.614V115.122z"/>
</svg>
`;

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

  const renderInputModal = () => {
    return (
      <>
        <View style={styles.searchWrap}>
          <View testID='listing-wizard-step1-search' style={styles.searchFieldWrap}>
            <AppTextField
              value={searchQuery}
              onChangeText={onSearchQueryChange}
              placeholder={copy.searchPlaceholder}
              placeholderTextColor={theme.colors.mapPickerTextSecondary}
              testID='listing-wizard-step1-search.input'
              inputStyle={styles.searchInput}
              inputProps={{
                multiline: true,
                numberOfLines: 3,
              }}
              mode='picker'
              onPress={() => setAddressModalOpen(true)}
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
              xml={mapFilterSvg}
              width={vs(16)}
              height={vs(16)}
              color={colorConstants.mainColor.text}
            />
          </Pressable>
        </View>
        {searchLoading ? (
          <ActivityIndicator accessibilityLabel='loading' testID='listing-wizard-step1-search-loading' />
        ) : null}
      </>
    )
  }

  return (
    <>
      <View style={{ flex: 1, position: 'relative' }} testID='listing-wizard-step1-root'>
        <MapsSelectWizardMap
          markerLatitude={markerLatitude}
          markerLongitude={markerLongitude}
          onPickCoordinate={onMapPickCoordinate}
          onMyLocationPress={onMyLocationPress}
          markerAccessibilityHint={markerAccessibilityHint}
          myLocationAccessibilityLabel={myLocationAccessibilityLabel}
          mapTestID='listing-wizard-step1-map-shell'
          topOverlay={<View style={searchOverlayStyle}>
            {renderInputModal()}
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
    </>
  );
}
