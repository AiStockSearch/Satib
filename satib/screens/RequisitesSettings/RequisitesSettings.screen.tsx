import React, { memo, useMemo } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { AppHeader } from '@/wrapper/AppHeader';
import { CtaButton } from '@/components/Molecules/CtaButton';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';
import type { RequisitesSettingsViewProps } from './RequisitesSettings.types';
import { RequisitesSettingsForm } from './RequisitesSettingsForm';

export const RequisitesSettingsView = memo(function RequisitesSettingsView({
  title,
  onPressBack,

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

  saveLabel,
  onPressSave,
  saveDisabled = false,
  saveLoading = false,
  submitResult,
  onBlurField,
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

  return (
    <View style={screenThemed.root}>
      <AppHeader 
     backgroundColor={colorsConstants.mainColor.background}
     actionGlyphTint={colorsConstants.mainColor.text} 
      title={title} canGoBack onPressBack={onPressBack} />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <RequisitesSettingsForm
          labels={labels}
          values={values}
          placeholders={placeholders}
          errors={errors}
          onChangeField={onChangeField}
          onPressCityRegion={onPressCityRegion}
          vatPayerLabel={vatPayerLabel}
          vatPayerChecked={vatPayerChecked}
          onToggleVatPayer={onToggleVatPayer}
          phoneCountryId={phoneCountryId}
          phoneDigits={phoneDigits}
          onChangePhoneDigits={onChangePhoneDigits}
          onPressPhoneCountry={onPressPhoneCountry}
          submitResult={submitResult}
          onBlurField={onBlurField}
        />
      </KeyboardAvoidingView>

      <View style={styles.bottomBar}>
        <CtaButton
          testID='requisites-save'
          label={saveLabel}
          flex
          onPress={onPressSave}
          variant='primarySolid'
          size='m'
          disabled={saveDisabled}
          loading={saveLoading}
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  flex: { flex: 1 },
  bottomBar: {
    paddingHorizontal: s(16),
    paddingBottom: vs(18),
    paddingTop: vs(8),
    backgroundColor: 'transparent',
  },
});
