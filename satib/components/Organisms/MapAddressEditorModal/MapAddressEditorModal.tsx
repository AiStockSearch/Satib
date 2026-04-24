import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type LayoutChangeEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppTextField } from '@/components/Molecules/AppTextField';
import { useTextFieldAutoScroll } from '@/components/Molecules/AppTextField/useTextFieldAutoScroll';
import { useTextFieldFocusChain } from '@/components/Molecules/AppTextField/useTextFieldFocusChain';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { ModalAppHeader } from '@/components/Molecules/Modal';
import { Typography } from '@/components/Typography';
import { colors as colorConstants } from '@/constants/Colors';
import { mapDebugInfo } from '@/core/maps/fabric';
import type { ListingWizardManualAddressForm } from '@/features/listing-wizard';
import type { MapsSelectWizardCopy } from '@/screens/CreateListing/components/MapsSelectWizard/types';
import { s, vs } from '@/utils/scale';

const FIELD_MAX_LENGTH = {
  postal: 16,
  region: 120,
  city: 120,
  district: 100,
  street: 200,
  house: 40,
} as const;

export type MapAddressEditorModalFieldId = keyof typeof FIELD_MAX_LENGTH;

const DEFAULT_FIELD_ORDER: MapAddressEditorModalFieldId[] = [
  'region',
  'city',
  'district',
  'street',
  'house',
  'postal',
];

const FORM_KEYS: Record<MapAddressEditorModalFieldId, keyof ListingWizardManualAddressForm> = {
  postal: 'postalCode',
  region: 'regionName',
  city: 'cityName',
  district: 'districtName',
  street: 'street',
  house: 'houseNumber',
};

export function getMapAddressEditorFieldValue(
  form: ListingWizardManualAddressForm,
  id: MapAddressEditorModalFieldId,
): string {
  const key = FORM_KEYS[id];
  return String(form[key] ?? '');
}

// RFC §5.1 / CL-PUX-A1: postal first when it already exists.
export function buildMapAddressEditorFieldOrder(
  initialForm: ListingWizardManualAddressForm,
): MapAddressEditorModalFieldId[] {
  const hasPostal = String(initialForm.postalCode ?? '').trim().length > 0;
  if (hasPostal) {
    return ['postal', 'region', 'city', 'district', 'street', 'house'];
  }
  return [...DEFAULT_FIELD_ORDER];
}

export type MapAddressEditorModalProps = {
  copy: MapsSelectWizardCopy;
  initialForm: ListingWizardManualAddressForm;
  initialFocusField?: MapAddressEditorModalFieldId | null;
  submitting: boolean;
  submitError: string | null;
  onClearSubmitError: () => void;
  onSubmitToMap: (form: ListingWizardManualAddressForm) => Promise<boolean>;
  onClose: () => void;
};

const EMPTY_MANUAL_ADDRESS_FORM: ListingWizardManualAddressForm = {
  regionName: '',
  cityName: '',
  districtName: '',
  postalCode: '',
  street: '',
  houseNumber: '',
  apartment: '',
};

export function MapAddressEditorModal({
  copy,
  initialForm,
  initialFocusField = null,
  submitting,
  submitError,
  onClearSubmitError,
  onSubmitToMap,
  onClose,
}: MapAddressEditorModalProps) {
  useEffect(() => {
    mapDebugInfo('address_modal.opened', {
      screen: 'CreateListingStep1',
      engineKind: 'react-native-yamap-plus',
    });
  }, []);

  const orderedFieldIds = useMemo(() => buildMapAddressEditorFieldOrder(initialForm), [initialForm]);
  const housePostalPairAtEnd = useMemo(() => {
    const n = orderedFieldIds.length;
    return n >= 2 && orderedFieldIds[n - 2] === 'house' && orderedFieldIds[n - 1] === 'postal';
  }, [orderedFieldIds]);

  const [form, setForm] = useState<ListingWizardManualAddressForm>(initialForm);
  const [houseRequiredShown, setHouseRequiredShown] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  const focusChain = useTextFieldFocusChain<MapAddressEditorModalFieldId>(orderedFieldIds);

  useEffect(() => {
    setForm(initialForm);
  }, [initialForm]);

  const autoScroll = useTextFieldAutoScroll({
    scroller: {
      mode: 'scrollView',
      scrollTo: (p) => scrollRef.current?.scrollTo?.(p),
    },
  });

  const setField = useCallback(
    (key: keyof ListingWizardManualAddressForm, value: string) => {
      onClearSubmitError();
      if (key === 'houseNumber' && String(value).trim().length > 0) {
        setHouseRequiredShown(false);
      }
      setForm((prev) => ({ ...prev, [key]: value }));
    },
    [onClearSubmitError],
  );

  const scheduleAutoScrollOnFocus = useCallback(
    (id: MapAddressEditorModalFieldId) => {
      setTimeout(() => {
        autoScroll.onFieldFocus(id);
      }, 40);
    },
    [autoScroll],
  );

  const registerFieldY = useCallback(
    (id: MapAddressEditorModalFieldId) => (e: LayoutChangeEvent) => {
      autoScroll.registerField(id, { mode: 'scrollView', y: e.nativeEvent.layout.y });
    },
    [autoScroll],
  );

  const registerHouseRowY = useCallback(
    (e: LayoutChangeEvent) => {
      const y = e.nativeEvent.layout.y;
      autoScroll.registerField('house', { mode: 'scrollView', y });
      autoScroll.registerField('postal', { mode: 'scrollView', y });
    },
    [autoScroll],
  );

  const scrollContentStyle = useMemo(
    () => [styles.scrollContent, { gap: vs(4), paddingHorizontal: s(20), paddingBottom: vs(20) }],
    [],
  );

  const handleSubmit = useCallback(async () => {
    Keyboard.dismiss();
    if (!String(form.houseNumber ?? '').trim()) {
      setHouseRequiredShown(true);
      return;
    }
    setHouseRequiredShown(false);
    const ok = await onSubmitToMap(form);
    mapDebugInfo('address_modal.submitted', {
      screen: 'CreateListingStep1',
      engineKind: 'react-native-yamap-plus',
      reason: ok ? 'success' : 'rejected',
    });
    if (ok) {
      onClose();
    }
  }, [form, onClose, onSubmitToMap]);

  const handleReset = useCallback(() => {
    onClearSubmitError();
    setHouseRequiredShown(false);
    setForm(EMPTY_MANUAL_ADDRESS_FORM);
  }, [onClearSubmitError]);

  const lastFieldId = orderedFieldIds[orderedFieldIds.length - 1];

  const renderSingleField = useCallback(
    (id: MapAddressEditorModalFieldId) => {
      const formKey = FORM_KEYS[id];
      const labelById: Record<MapAddressEditorModalFieldId, string> = {
        region: copy.addressFieldRegion,
        city: copy.addressFieldCity,
        district: copy.addressFieldDistrict,
        street: copy.addressFieldStreet,
        house: copy.addressFieldHouse,
        postal: copy.addressFieldPostal,
      };
      const label = labelById[id];
      const isLastField = id === lastFieldId;
      const hasValue = String(form[formKey] ?? '').trim().length > 0;
      const houseEmptyError = id === 'house' && houseRequiredShown && !String(form.houseNumber ?? '').trim();
      const keyboardType: 'default' | 'number-pad' | undefined = id === 'postal' ? 'number-pad' : undefined;
      return (
        <View key={id} onLayout={registerFieldY(id)}>
          <AppTextField
            ref={focusChain.setRef(id)}
            label={label}
            value={form[formKey]}
            onChangeText={(v) => setField(formKey, v)}
            placeholder={label}
            testID={`listing-wizard-step1-address-modal-field-${id}`}
            status={houseEmptyError ? 'error' : 'default'}
            errorText={houseEmptyError ? copy.addressFieldHouseRequired : ''}
            onFocus={() => scheduleAutoScrollOnFocus(id)}
            onSubmitEditing={() => {
              if (isLastField) {
                Keyboard.dismiss();
                return;
              }
              focusChain.focusNext(id);
            }}
            inputProps={{
              maxLength: FIELD_MAX_LENGTH[id],
              returnKeyType: focusChain.getNextReturnKeyType(id),
              blurOnSubmit: isLastField,
              ...(keyboardType ? { keyboardType } : {}),
            }}
            rightAccessory={
              hasValue ? (
                <Pressable
                  onPress={() => setField(formKey, '')}
                  hitSlop={8}
                  testID={`listing-wizard-step1-address-modal-field-${id}-clear`}
                >
                  <Typography style={styles.clearGlyph}>x</Typography>
                </Pressable>
              ) : null
            }
          />
        </View>
      );
    },
    [
      copy.addressFieldCity,
      copy.addressFieldDistrict,
      copy.addressFieldHouse,
      copy.addressFieldHouseRequired,
      copy.addressFieldPostal,
      copy.addressFieldRegion,
      copy.addressFieldStreet,
      focusChain,
      form,
      houseRequiredShown,
      lastFieldId,
      registerFieldY,
      scheduleAutoScrollOnFocus,
      setField,
    ],
  );

  const renderHousePostalRow = useCallback(() => {
    const houseEmptyError = houseRequiredShown && !String(form.houseNumber ?? '').trim();
    return (
      <View key='house-postal-row' onLayout={registerHouseRowY}>
        <View style={styles.houseRow}>
          <View style={styles.houseCol}>
            <AppTextField
              ref={focusChain.setRef('house')}
              label={copy.addressFieldHouse}
              value={form.houseNumber}
              onChangeText={(v) => setField('houseNumber', v)}
              placeholder={copy.addressFieldHouse}
              testID='listing-wizard-step1-address-modal-field-house'
              status={houseEmptyError ? 'error' : 'default'}
              errorText={houseEmptyError ? copy.addressFieldHouseRequired : ''}
              onFocus={() => scheduleAutoScrollOnFocus('house')}
              onSubmitEditing={() => focusChain.focusNext('house')}
              inputProps={{
                maxLength: FIELD_MAX_LENGTH.house,
                returnKeyType: focusChain.getNextReturnKeyType('house'),
                blurOnSubmit: false,
              }}
              rightAccessory={
                String(form.houseNumber ?? '').trim().length > 0 ? (
                  <Pressable
                    onPress={() => setField('houseNumber', '')}
                    hitSlop={8}
                    testID='listing-wizard-step1-address-modal-field-house-clear'
                  >
                    <Typography style={styles.clearGlyph}>x</Typography>
                  </Pressable>
                ) : null
              }
            />
          </View>
          <View style={styles.houseCol}>
            <AppTextField
              ref={focusChain.setRef('postal')}
              label={copy.addressFieldPostal}
              value={form.postalCode}
              onChangeText={(v) => setField('postalCode', v)}
              placeholder={copy.addressFieldPostal}
              testID='listing-wizard-step1-address-modal-field-postal'
              status='default'
              inputRowStyle={{ flex: 1 }}
              errorText=''
              onFocus={() => scheduleAutoScrollOnFocus('postal')}
              onSubmitEditing={() => Keyboard.dismiss()}
              inputProps={{
                maxLength: FIELD_MAX_LENGTH.postal,
                returnKeyType: focusChain.getNextReturnKeyType('postal'),
                blurOnSubmit: true,
                keyboardType: 'number-pad',
              }}
              rightAccessory={
                String(form.postalCode ?? '').trim().length > 0 ? (
                  <Pressable
                    onPress={() => setField('postalCode', '')}
                    hitSlop={8}
                    testID='listing-wizard-step1-address-modal-field-postal-clear'
                  >
                    <Typography style={styles.clearGlyph}>x</Typography>
                  </Pressable>
                ) : null
              }
            />
          </View>
        </View>
      </View>
    );
  }, [
    copy.addressFieldHouse,
    copy.addressFieldHouseRequired,
    copy.addressFieldPostal,
    focusChain,
    form.houseNumber,
    form.postalCode,
    houseRequiredShown,
    registerHouseRowY,
    scheduleAutoScrollOnFocus,
    setField,
  ]);

  useEffect(() => {
    if (!initialFocusField) return;
    const timeout = setTimeout(() => {
      focusChain.focusField(initialFocusField);
    }, 80);
    return () => clearTimeout(timeout);
  }, [focusChain, initialFocusField]);

  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <View style={{ position: 'relative', paddingHorizontal: s(20), paddingTop: vs(20) + insets.top }}>
        <ModalAppHeader
          title={copy.addressModalTitle}
          subtitle=''
          titleEmphasis='subdued'
          closeLabel={copy.addressModalCloseLabel}
          onClose={onClose}
          testIDPrefix='listing-wizard-step1-address-modal'
        />
      </View>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboard}
        keyboardVerticalOffset={Platform.OS === 'ios' ? vs(8) : 0}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={scrollContentStyle}
          keyboardShouldPersistTaps='handled'
          showsVerticalScrollIndicator={false}
        >
          {orderedFieldIds.map((id, idx) => {
            if (housePostalPairAtEnd && id === 'postal' && orderedFieldIds[idx - 1] === 'house') {
              return null;
            }
            if (housePostalPairAtEnd && id === 'house') {
              return renderHousePostalRow();
            }
            return renderSingleField(id);
          })}

          {submitError ? (
            <Typography variant='body' style={styles.submitError} testID='listing-wizard-step1-address-modal-error'>
              {submitError}
            </Typography>
          ) : null}

          <View style={styles.actions}>
            <CtaButton
              variant='secondary'
              label={copy.addressModalCancelLabel}
              onPress={handleReset}
              flex
              disabled={submitting}
              testID='listing-wizard-step1-address-modal-reset'
            />
            <CtaButton
              variant='primarySolid'
              label={copy.addressModalSubmitLabel}
              onPress={() => void handleSubmit()}
              flex
              loading={submitting}
              disabled={submitting}
              testID='listing-wizard-step1-address-modal-save'
            />
          </View>

          <View style={styles.bottomSpacer} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    zIndex: 1000,
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colorConstants.mainColor.background,
  },
  keyboard: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: vs(100),
  },
  houseRow: {
    flexDirection: 'row',
    gap: s(16),
  },
  houseCol: {
    flex: 1,
    maxWidth: '50%',
  },
  submitError: {
    marginTop: vs(8),
    color: colorConstants.dangerPrimary.text,
  },
  actions: {
    flexDirection: 'row',
    gap: s(12),
    marginTop: vs(16),
  },
  clearGlyph: {
    color: colorConstants.footerLink.text,
    fontSize: vs(14),
    lineHeight: vs(14),
    paddingHorizontal: s(2),
  },
  bottomSpacer: {
    height: vs(20),
  },
});
