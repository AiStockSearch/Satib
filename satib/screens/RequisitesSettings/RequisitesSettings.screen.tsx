import React, { memo } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { AppHeader } from '@/components/AppHeader';
import { Typography } from '@/components/Typography';
import { PrimaryCtaButton } from '@/components/Molecules/PrimaryCtaButton';
import { SettingsFormCheckboxRow } from '@/components/Molecules/SettingsFormCheckboxRow';
import { SettingsFormSelectRow } from '@/components/Molecules/SettingsFormSelectRow';
import { SettingsFormTextField } from '@/components/Molecules/SettingsFormTextField';
import { ms, s, vs } from '@/utils/scale';

import type { RequisitesSettingsViewProps } from './RequisitesSettings.types';

export const RequisitesSettingsView = memo(function RequisitesSettingsView({
  screenBg,
  title,
  onPressBack,

  companyNameLabel,
  companyNameValue,
  companyNamePlaceholder,
  onChangeCompanyName,

  legalAddressLabel,
  legalAddressValue,
  legalAddressPlaceholder,
  onChangeLegalAddress,

  indexLabel,
  indexValue,
  indexPlaceholder,
  onChangeIndex,

  cityRegionLabel,
  cityRegionValue,
  cityRegionPlaceholder,
  onPressCityRegion,

  egghulLabel,
  egghulValue,
  egghulPlaceholder,
  onChangeEgghul,

  vatPayerLabel,
  vatPayerChecked,
  onToggleVatPayer,

  innLabel,
  innValue,
  innPlaceholder,
  onChangeInn,

  contactPersonLabel,
  contactPersonValue,
  contactPersonPlaceholder,
  onChangeContactPerson,

  phoneLabel,
  phoneValue,

  emailLabel,
  emailValue,
  emailPlaceholder,
  onChangeEmail,

  saveLabel,
  onPressSave,
}: RequisitesSettingsViewProps) {
  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]}>
      <AppHeader title={title} canGoBack onPressBack={onPressBack} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.form}>
          <SettingsFormTextField
            label={companyNameLabel}
            value={companyNameValue}
            placeholder={companyNamePlaceholder}
            onChangeText={onChangeCompanyName}
            testID='requisites-company-name'
            labelMarginBottom={vs(6)}
          />

          <SettingsFormTextField
            label={legalAddressLabel}
            value={legalAddressValue}
            placeholder={legalAddressPlaceholder}
            onChangeText={onChangeLegalAddress}
            testID='requisites-legal-address'
            labelMarginBottom={vs(6)}
          />

          <SettingsFormTextField
            label={indexLabel}
            value={indexValue}
            placeholder={indexPlaceholder}
            onChangeText={onChangeIndex}
            testID='requisites-index'
            labelMarginBottom={vs(6)}
          />

          <SettingsFormSelectRow
            label={cityRegionLabel}
            value={cityRegionValue}
            placeholder={cityRegionPlaceholder}
            onPress={onPressCityRegion}
            testID='requisites-city-region'
            containerBackgroundColor='#FFFFFF'
            valueTextColor='rgba(0,0,0,0.55)'
            labelMarginBottom={vs(6)}
            chevronName={{ ios: 'chevron.down', android: 'chevron_right', web: 'chevron_right' }}
            chevronRotateDeg='-90deg'
            chevronTintColor='rgba(0,0,0,0.45)'
          />

          <SettingsFormTextField
            label={egghulLabel}
            value={egghulValue}
            placeholder={egghulPlaceholder}
            onChangeText={onChangeEgghul}
            testID='requisites-egghul'
            labelMarginBottom={vs(6)}
          />

          <SettingsFormCheckboxRow
            label={vatPayerLabel}
            checked={vatPayerChecked}
            onToggle={onToggleVatPayer}
            testID='requisites-vat-checkbox'
          />

          <SettingsFormTextField
            label={innLabel}
            value={innValue}
            placeholder={innPlaceholder}
            onChangeText={onChangeInn}
            testID='requisites-inn'
            labelMarginBottom={vs(6)}
          />

          <SettingsFormTextField
            label={contactPersonLabel}
            value={contactPersonValue}
            placeholder={contactPersonPlaceholder}
            onChangeText={onChangeContactPerson}
            testID='requisites-contact-person'
            labelMarginBottom={vs(6)}
          />

          <View>
            <Typography variant='caption' weight='light' style={styles.label}>
              {phoneLabel}
            </Typography>
            <View style={styles.phoneInput}>
              <View style={styles.phoneIcon} />
              <TextInput value={phoneValue} editable={false} style={styles.phoneText} />
            </View>
          </View>

          <SettingsFormTextField
            label={emailLabel}
            value={emailValue}
            placeholder={emailPlaceholder}
            onChangeText={onChangeEmail}
            testID='requisites-email'
            labelMarginBottom={vs(6)}
          />
          <View style={styles.bottomSpacer} />
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <PrimaryCtaButton label={saveLabel} onPress={onPressSave} testID='requisites-save' />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: s(16),
    paddingTop: vs(16),
    paddingBottom: vs(24),
  },
  form: {
    gap: vs(12),
  },
  label: {
    color: 'rgba(0,0,0,0.45)',
    marginBottom: vs(6),
  },
  field: {
    gap: vs(8),
  },
  input: {
    height: vs(50),
    backgroundColor: '#F2F2F2',
    borderRadius: ms(10),
    paddingHorizontal: s(14),
    color: '#232325',
    fontSize: 16,
    paddingVertical: 0,
  },
  selectRow: {
    height: vs(50),
    backgroundColor: '#F2F2F2',
    borderRadius: ms(10),
    paddingHorizontal: s(14),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectText: {
    color: 'rgba(0,0,0,0.55)',
    flex: 1,
    marginRight: s(12),
  },
  selectChevron: {
    transform: [{ rotate: '-90deg' }],
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(10),
    paddingVertical: vs(2),
  },
  checkboxSquare: {
    width: s(18),
    height: s(18),
    borderRadius: ms(4),
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSquareChecked: {
    backgroundColor: '#6EC684',
    borderColor: '#6EC684',
  },
  checkboxLabel: {
    color: 'rgba(0,0,0,0.55)',
  },
  phoneInput: {
    height: vs(50),
    backgroundColor: '#FFFFFF',
    borderRadius: ms(10),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: s(14),
    gap: s(10),
  },
  phoneIcon: {
    width: s(26),
    height: vs(12),
    borderRadius: ms(4),
    backgroundColor: '#6EC684',
    alignSelf: 'center',
  },
  phoneText: {
    flex: 1,
    color: 'rgba(0,0,0,0.45)',
    fontSize: 14,
    paddingVertical: 0,
  },
  bottomSpacer: {
    height: vs(24),
  },
  bottomBar: {
    paddingHorizontal: s(16),
    paddingBottom: vs(18),
    paddingTop: vs(8),
    backgroundColor: 'transparent',
  },
});

// Intentionally no local Field component: use shared SettingsForm* molecules.
