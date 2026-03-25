import React, { memo, useMemo } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { AppHeader } from '@/wrapper/AppHeader';
import { Typography } from '@/components/Typography';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { SettingsFormCheckboxRow } from '@/components/Molecules/SettingsFormCheckboxRow';
import { SettingsFormSelectRow } from '@/components/Molecules/SettingsFormSelectRow';
import { SettingsFormTextField } from '@/components/Molecules/SettingsFormTextField';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { RequisitesSettingsViewProps } from './RequisitesSettings.types';

export const RequisitesSettingsView = memo(function RequisitesSettingsView({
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
  const { colors } = useTheme<AppRestyleTheme>();

  const screenThemed = useMemo(
    () =>
      StyleSheet.create({
        root: {
          flex: 1,
          backgroundColor: colors.settingsScreenCanvas,
        },
      }),
    [colors.settingsScreenCanvas]
  );

  const phoneStyles = useMemo(
    () =>
      StyleSheet.create({
        label: {
          color: colors.settingsFormCheckboxLabel,
          marginBottom: vs(6),
        },
        phoneInput: {
          backgroundColor: colors.settingsCardSurface,
        },
        phoneIcon: {
          backgroundColor: colors.settingsPhoneAccentBar,
        },
        phoneText: {
          color: colors.settingsFormCheckboxLabel,
        },
      }),
    [
      colors.settingsCardSurface,
      colors.settingsFormCheckboxLabel,
      colors.settingsPhoneAccentBar,
    ]
  );

  return (
    <View style={screenThemed.root}>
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
            labelMarginBottom={vs(6)}
            chevronName={{ ios: 'chevron.down', android: 'chevron_right', web: 'chevron_right' }}
            chevronRotateDeg='-90deg'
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
            <Typography variant='caption' weight='light' style={phoneStyles.label}>
              {phoneLabel}
            </Typography>
            <View style={[styles.phoneInput, phoneStyles.phoneInput]}>
              <View style={[styles.phoneIcon, phoneStyles.phoneIcon]} />
              <TextInput value={phoneValue} editable={false} style={[styles.phoneText, phoneStyles.phoneText]} />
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
        <CtaButton
          testID='requisites-save'
          label={saveLabel}
          onPress={onPressSave}
          variant='primarySolid'
          size='m'
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: s(16),
    paddingTop: vs(16),
    paddingBottom: vs(24),
  },
  form: {
    gap: vs(12),
  },
  phoneInput: {
    height: vs(50),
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
    alignSelf: 'center',
  },
  phoneText: {
    flex: 1,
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
