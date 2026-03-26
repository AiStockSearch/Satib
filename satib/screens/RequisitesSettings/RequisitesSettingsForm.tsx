import React, { memo, useCallback, useEffect, useMemo, useRef } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { AppTextField } from '@/components/Molecules/AppTextField';
import { PhoneField } from '@/components/Molecules/PhoneField';
import { SettingsFormCheckboxRow } from '@/components/Molecules/SettingsFormCheckboxRow';
import { getPhoneCountry } from '@/utils/phone';
import { s, vs } from '@/utils/scale';
import { useTextFieldAutoScroll } from '@/components/Molecules/AppTextField/useTextFieldAutoScroll';
import { useTextFieldFocusChain } from '@/components/Molecules/AppTextField/useTextFieldFocusChain';

import type {
  RequisitesSettingsSubmitResult,
  RequisitesSettingsViewProps,
} from './RequisitesSettings.types';

type FieldId =
  | 'companyName'
  | 'legalAddress'
  | 'index'
  | 'cityRegion'
  | 'egghul'
  | 'inn'
  | 'contactPerson'
  | 'phone'
  | 'email';

export const RequisitesSettingsForm = memo(function RequisitesSettingsForm({
  labels,
  values,
  placeholders,
  errors,
  onChangeField,
  onPressCityRegion,

  vatPayerLabel,
  vatPayerChecked,
  onToggleVatPayer,

  phoneCountryId,
  phoneDigits,
  onChangePhoneDigits,
  onPressPhoneCountry,
  phonePlaceholderOverride,

  submitResult,
  onBlurField,
}: Pick<
  RequisitesSettingsViewProps,
  | 'labels'
  | 'values'
  | 'placeholders'
  | 'errors'
  | 'onChangeField'
  | 'onPressCityRegion'
  | 'vatPayerLabel'
  | 'vatPayerChecked'
  | 'onToggleVatPayer'
  | 'phoneCountryId'
  | 'phoneDigits'
  | 'onChangePhoneDigits'
  | 'onPressPhoneCountry'
  | 'phonePlaceholderOverride'
  | 'submitResult'
  | 'onBlurField'
>) {
  const phoneCountry = useMemo(() => getPhoneCountry(phoneCountryId), [phoneCountryId]);

  const scrollRef = useRef<ScrollView>(null);
  const phoneInputRef = useRef<TextInput>(null);
  const orderedIds = useMemo<FieldId[]>(
    () => ['companyName', 'legalAddress', 'index', 'cityRegion', 'egghul', 'inn', 'contactPerson', 'phone', 'email'],
    [],
  );
  const focusChain = useTextFieldFocusChain<FieldId>(orderedIds);

  const autoScroll = useTextFieldAutoScroll({
    scroller: {
      mode: 'scrollView',
      scrollTo: (p) => scrollRef.current?.scrollTo?.(p),
    },
  });

  const scheduleAutoScrollOnFocus = useCallback(
    (id: FieldId) => {
      // Небольшая задержка, чтобы клавиатура успела открыться и скролл был стабильным.
      setTimeout(() => {
        autoScroll.onFieldFocus(id);
      }, 40);
    },
    [autoScroll],
  );

  const registerFieldY = useCallback(
    (id: FieldId) => (e: any) => {
      autoScroll.registerField(id, { mode: 'scrollView', y: e.nativeEvent.layout.y });
    },
    [autoScroll],
  );

  const valuesById = useMemo<Record<FieldId, string>>(
    () => ({
      companyName: values.companyName,
      legalAddress: values.legalAddress,
      index: values.index,
      cityRegion: values.region,
      egghul: values.egghul,
      inn: values.inn,
      contactPerson: values.contactPerson,
      phone: phoneDigits,
      email: values.email,
    }),
    [phoneDigits, values],
  );

  const getNextId = useCallback(
    (current: FieldId): FieldId => {
      const emptyIds = orderedIds.filter((id) => valuesById[id].trim().length === 0);
      if (emptyIds.length > 0) {
        const firstEmptyNotCurrent = emptyIds.find((id) => id !== current);
        if (firstEmptyNotCurrent) return firstEmptyNotCurrent;
      }
      const idx = orderedIds.indexOf(current);
      const next = orderedIds[(idx + 1) % orderedIds.length];
      return next ?? orderedIds[0]!;
    },
    [orderedIds, valuesById],
  );

  const focusField = useCallback(
    (id: FieldId) => {
      autoScroll.onFieldFocus(id);
      if (id === 'cityRegion') {
        onPressCityRegion();
        return;
      }
      if (id === 'phone') {
        phoneInputRef.current?.focus();
        return;
      }
      focusChain.focusField(id);
    },
    [autoScroll, focusChain, onPressCityRegion],
  );

  const onSubmitField = useCallback(
    (id: FieldId) => {
      const next = getNextId(id);
      focusField(next);
    },
    [focusField, getNextId],
  );

  const errorsById = useMemo<Partial<Record<FieldId, string>>>(
    () => ({
      companyName: errors?.companyName,
      legalAddress: errors?.legalAddress,
      index: errors?.index,
      cityRegion: errors?.region,
      egghul: errors?.egghul,
      inn: errors?.inn,
      contactPerson: errors?.contactPerson,
      phone: errors?.phone,
      email: errors?.email,
    }),
    [errors],
  );

  useEffect(() => {
    if (!submitResult || submitResult.ok) return;
    const attemptId = submitResult.attemptId;
    if (attemptId <= 0) return;

    const explicit = mapSubmitFieldToFormId(submitResult.firstInvalidField);
    const firstWithError = explicit ? explicit : orderedIds.find((id) => Boolean(errorsById[id]));
    if (!firstWithError) return;
    focusField(firstWithError);
  }, [errorsById, focusField, orderedIds, submitResult]);

  return (
    <ScrollView
      ref={scrollRef}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps='handled'
    >
      <View style={styles.form}>
        <View onLayout={registerFieldY('companyName')}>
          <AppTextField
            ref={focusChain.setRef('companyName')}
            label={labels.companyName}
            value={values.companyName}
            placeholder={placeholders.companyName}
            onChangeText={(v) => onChangeField('companyName', v)}
            testID='requisites-company-name'
            onFocus={() => scheduleAutoScrollOnFocus('companyName')}
            onBlur={() => onBlurField?.('companyName')}
            onSubmitEditing={() => onSubmitField('companyName')}
            inputProps={{ returnKeyType: 'next', blurOnSubmit: false }}
            status={errors?.companyName ? 'error' : 'default'}
            errorText={errors?.companyName}
          />
        </View>

        <View onLayout={registerFieldY('legalAddress')}>
          <AppTextField
            ref={focusChain.setRef('legalAddress')}
            label={labels.legalAddress}
            value={values.legalAddress}
            placeholder={placeholders.legalAddress}
            onChangeText={(v) => onChangeField('legalAddress', v)}
            testID='requisites-legal-address'
            onFocus={() => scheduleAutoScrollOnFocus('legalAddress')}
            onBlur={() => onBlurField?.('legalAddress')}
            onSubmitEditing={() => onSubmitField('legalAddress')}
            inputProps={{ returnKeyType: 'next', blurOnSubmit: false }}
            status={errors?.legalAddress ? 'error' : 'default'}
            errorText={errors?.legalAddress}
          />
        </View>

        <View onLayout={registerFieldY('index')}>
          <AppTextField
            ref={focusChain.setRef('index')}
            label={labels.index}
            value={values.index}
            placeholder={placeholders.index}
            onChangeText={(v) => onChangeField('index', v)}
            testID='requisites-index'
            onFocus={() => scheduleAutoScrollOnFocus('index')}
            onBlur={() => onBlurField?.('index')}
            onSubmitEditing={() => onSubmitField('index')}
            inputProps={{ keyboardType: 'number-pad', returnKeyType: 'next', blurOnSubmit: false }}
            status={errors?.index ? 'error' : 'default'}
            errorText={errors?.index}
          />
        </View>

        <View onLayout={registerFieldY('cityRegion')}>
          <AppTextField
            label={labels.region}
            value={values.region}
            placeholder={placeholders.region}
            onChangeText={() => undefined}
            mode='picker'
            onPress={onPressCityRegion}
            testID='requisites-city-region'
            status={errors?.region ? 'error' : 'default'}
            errorText={errors?.region}
          />
        </View>

        <View onLayout={registerFieldY('egghul')}>
          <AppTextField
            ref={focusChain.setRef('egghul')}
            label={labels.egghul}
            value={values.egghul}
            placeholder={placeholders.egghul}
            onChangeText={(v) => onChangeField('egghul', v)}
            testID='requisites-egghul'
            onFocus={() => scheduleAutoScrollOnFocus('egghul')}
            onBlur={() => onBlurField?.('egghul')}
            onSubmitEditing={() => onSubmitField('egghul')}
            inputProps={{ returnKeyType: 'next', blurOnSubmit: false }}
            status={errors?.egghul ? 'error' : 'default'}
            errorText={errors?.egghul}
          />
        </View>

        <SettingsFormCheckboxRow
          label={vatPayerLabel}
          checked={vatPayerChecked}
          onToggle={onToggleVatPayer}
          testID='requisites-vat-checkbox'
        />

        <View onLayout={registerFieldY('inn')}>
          <AppTextField
            ref={focusChain.setRef('inn')}
            label={labels.inn}
            value={values.inn}
            placeholder={placeholders.inn}
            onChangeText={(v) => onChangeField('inn', v)}
            testID='requisites-inn'
            onFocus={() => scheduleAutoScrollOnFocus('inn')}
            onBlur={() => onBlurField?.('inn')}
            onSubmitEditing={() => onSubmitField('inn')}
            inputProps={{ keyboardType: 'number-pad', returnKeyType: 'next', blurOnSubmit: false }}
            status={errors?.inn ? 'error' : 'default'}
            errorText={errors?.inn}
          />
        </View>

        <View onLayout={registerFieldY('contactPerson')}>
          <AppTextField
            ref={focusChain.setRef('contactPerson')}
            label={labels.contactPerson}
            value={values.contactPerson}
            placeholder={placeholders.contactPerson}
            onChangeText={(v) => onChangeField('contactPerson', v)}
            testID='requisites-contact-person'
            onFocus={() => scheduleAutoScrollOnFocus('contactPerson')}
            onBlur={() => onBlurField?.('contactPerson')}
            onSubmitEditing={() => onSubmitField('contactPerson')}
            inputProps={{ autoCapitalize: 'words', returnKeyType: 'next', blurOnSubmit: false }}
            status={errors?.contactPerson ? 'error' : 'default'}
            errorText={errors?.contactPerson}
          />
        </View>

        <View onLayout={registerFieldY('phone')}>
          <PhoneField
            label={labels.phone}
            country={phoneCountry}
            digits={phoneDigits}
            onChangeDigits={onChangePhoneDigits}
            onPressCountry={onPressPhoneCountry}
            testIDPrefix='requisites.phoneField'
            placeholderOverride={phonePlaceholderOverride}
            inputRef={phoneInputRef}
            onFocusInput={() => scheduleAutoScrollOnFocus('phone')}
            onBlurInput={() => onBlurField?.('phone')}
            onSubmitEditing={() => onSubmitField('phone')}
            returnKeyType='next'
            errorMessage={errors?.phone ?? null}
          />
        </View>

        <View onLayout={registerFieldY('email')}>
          <AppTextField
            ref={focusChain.setRef('email')}
            label={labels.email}
            value={values.email}
            placeholder={placeholders.email}
            onChangeText={(v) => onChangeField('email', v)}
            testID='requisites-email'
            onFocus={() => scheduleAutoScrollOnFocus('email')}
            onBlur={() => onBlurField?.('email')}
            onSubmitEditing={() => onSubmitField('email')}
            inputProps={{
              keyboardType: 'email-address',
              autoCapitalize: 'none',
              returnKeyType: 'next',
              blurOnSubmit: false,
            }}
            status={errors?.email ? 'error' : 'default'}
            errorText={errors?.email}
          />
        </View>

        <View style={styles.bottomSpacer} />
      </View>
    </ScrollView>
  );
});

function mapSubmitFieldToFormId(
  key: RequisitesSettingsSubmitResult['firstInvalidField'],
): FieldId | null {
  if (!key) return null;
  if (key === 'region') return 'cityRegion';
  // остальные ключи совпадают по имени с FieldId
  return key as Exclude<FieldId, 'cityRegion'>;
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: s(16),
    paddingTop: vs(16),
    paddingBottom: vs(24),
  },
  form: {
    gap: vs(12),
  },
  bottomSpacer: {
    height: vs(24),
  },
});

