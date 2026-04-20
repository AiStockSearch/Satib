import { AppTextField } from '@/components/Molecules/AppTextField';
import { useTextFieldAutoScroll } from '@/components/Molecules/AppTextField/useTextFieldAutoScroll';
import { useTextFieldFocusChain } from '@/components/Molecules/AppTextField/useTextFieldFocusChain';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { ModalAppHeader } from '@/components/Molecules/Modal';
import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import type { ListingWizardManualAddressForm } from '@/features/listing-wizard';
import { s, vs } from '@/utils/scale';
import { useCallback, useMemo, useRef, useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import type { MapsSelectWizardCopy } from './types';

const FIELD_MAX_LENGTH = {
  postal: 16,
  region: 120,
  city: 120,
  district: 100,
  street: 200,
  house: 40,
} as const;

type AddressFieldId = keyof typeof FIELD_MAX_LENGTH;

const ORDERED_FIELD_IDS: AddressFieldId[] = [
  'region',
  'city',
  'district',
  'street',
  'house',
  'postal',
];

const FORM_KEYS: Record<AddressFieldId, keyof ListingWizardManualAddressForm> = {
  postal: 'postalCode',
  region: 'regionName',
  city: 'cityName',
  district: 'districtName',
  street: 'street',
  house: 'houseNumber',
};

export type AddressModalProps = {
  copy: MapsSelectWizardCopy;
  initialForm: ListingWizardManualAddressForm;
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

export function AddressModal({
  copy,
  initialForm,
  submitting,
  submitError,
  onClearSubmitError,
  onSubmitToMap,
  onClose,
}: AddressModalProps) {
  const [form, setForm] = useState<ListingWizardManualAddressForm>(initialForm);
  const scrollRef = useRef<ScrollView>(null);
  const focusChain = useTextFieldFocusChain<AddressFieldId>(ORDERED_FIELD_IDS);

  const autoScroll = useTextFieldAutoScroll({
    scroller: {
      mode: 'scrollView',
      scrollTo: (p) => scrollRef.current?.scrollTo?.(p),
    },
  });

  const setField = useCallback((key: keyof ListingWizardManualAddressForm, value: string) => {
    onClearSubmitError();
    setForm((prev) => ({ ...prev, [key]: value }));
  }, [onClearSubmitError]);

  const scheduleAutoScrollOnFocus = useCallback(
    (id: AddressFieldId) => {
      setTimeout(() => {
        autoScroll.onFieldFocus(id);
      }, 40);
    },
    [autoScroll],
  );

  const registerFieldY = useCallback(
    (id: AddressFieldId) => (e: LayoutChangeEvent) => {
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
    () => [styles.scrollContent, { gap: vs(4), paddingHorizontal: s(20) }],
    [],
  );

  const handleSubmit = useCallback(async () => {
    Keyboard.dismiss();
    const ok = await onSubmitToMap(form);
    if (ok) {
      onClose();
    }
  }, [form, onClose, onSubmitToMap]);

  const handleReset = useCallback(() => {
    onClearSubmitError();
    setForm(EMPTY_MANUAL_ADDRESS_FORM);
  }, [onClearSubmitError]);

  const field = (id: AddressFieldId, label: string, placeholder: string, keyboardType?: 'default' | 'number-pad') => {
    const formKey = FORM_KEYS[id];
    const isLastField = id === 'postal';
    const hasValue = String(form[formKey] ?? '').trim().length > 0;
    return (
      <View onLayout={registerFieldY(id)}>
        <AppTextField
          ref={focusChain.setRef(id)}
          label={label}
          value={form[formKey]}
          onChangeText={(v) => setField(formKey, v)}
          placeholder={placeholder}
          testID={`listing-wizard-step1-address-modal-field-${id}`}
          status='default'
          errorText=''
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
  };

  return (
    <View style={styles.root}>
      <View style={{ position: 'relative', paddingHorizontal: s(20), paddingTop: vs(10) }}>
        <ModalAppHeader
          title={copy.addressModalTitle}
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
          {field('region', copy.addressFieldRegion, copy.addressFieldRegion)}
          {field('city', copy.addressFieldCity, copy.addressFieldCity)}
          {field('district', copy.addressFieldDistrict, copy.addressFieldDistrict)}
          {field('street', copy.addressFieldStreet, copy.addressFieldStreet)}
          <View onLayout={registerHouseRowY}>
            <View style={styles.houseRow}>
              <View style={styles.houseCol}>
                <AppTextField
                  ref={focusChain.setRef('house')}
                  label={copy.addressFieldHouse}
                  value={form.houseNumber}
                  onChangeText={(v) => setField('houseNumber', v)}
                  placeholder={copy.addressFieldHouse}
                  testID='listing-wizard-step1-address-modal-field-house'
                  status='default'
                  errorText=''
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
    backgroundColor: colorsConstants.mainColor.background,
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
    color: colorsConstants.dangerPrimary.text,
  },
  actions: {
    flexDirection: 'row',
    gap: s(12),
    marginTop: vs(16),
  },
  clearGlyph: {
    color: colorsConstants.footerLink.text,
    fontSize: vs(14),
    lineHeight: vs(14),
    paddingHorizontal: s(2),
  },
  bottomSpacer: {
    height: vs(24),
  },
});
