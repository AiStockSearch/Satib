import { MapAddressPickerField } from '@/components/Molecules/MapAddressPickerField';
import {
  MapAddressEditorModal,
  type MapAddressEditorModalFieldId,
} from '@/components/Organisms/MapAddressEditorModal';
import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';
import { useTheme } from '@shopify/restyle';
import { useCallback, useMemo, useState } from 'react';
import { Keyboard, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MapsSelectWizardMap } from './screen';
import { createMapsSelectWizardStyles } from './styles';
import type { MapsSelectWizardProps } from './types';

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
  const [addressModalInitialFocus, setAddressModalInitialFocus] = useState<MapAddressEditorModalFieldId | null>(null);
  const [addressModalSession, setAddressModalSession] = useState(0);
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createMapsSelectWizardStyles(theme.colors), [theme.colors]);
  const insets = useSafeAreaInsets();
  const searchOverlayStyle = useMemo(
    () => [styles.searchOverlay, { top: vs(10) }],
    [insets.top, styles.searchOverlay],
  );

  const openAddressModal = useCallback(
    (initialFocus: MapAddressEditorModalFieldId | null = null) => {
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
            <MapAddressPickerField
              searchQuery={searchQuery}
              onSearchQueryChange={onSearchQueryChange}
              placeholder={copy.searchPlaceholder}
              openAddressEditorAccessibilityLabel={copy.openAddressEditorAccessibilityLabel}
              searchLoading={searchLoading}
              onOpenSearchPicker={() => setAddressModalOpen(true)}
              onOpenAddressEditor={() => openAddressModal(null)}
              styles={{
                searchWrap: styles.searchWrap,
                searchFieldWrap: styles.searchFieldWrap,
                searchInput: styles.searchInput,
                addressOpenBtn: styles.addressOpenBtn,
              }}
            />
          </View>
          }
        />
      </View>
      {addressModalOpen ? (
        <MapAddressEditorModal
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
