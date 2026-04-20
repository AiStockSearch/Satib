import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppHeader } from '@/wrapper/AppHeader';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { AppTextField } from '@/components/Molecules/AppTextField';
import { PhoneField } from '@/components/Molecules/PhoneField';
import { s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';
import type { EditContactsViewProps } from './EditContacts.types';

export const EditContactsView = memo(function EditContactsView({
  screenBg,
  title,
  onPressBack,
  nameLabel,
  nameValue,
  namePlaceholder,
  onChangeName,
  nameStatus,
  nameErrorText,
  locationLabel,
  locationValue,
  locationPlaceholder,
  onPressLocation,
  locationStatus,
  locationErrorText,
  phoneLabel,
  phoneCountry,
  phoneDigits,
  onChangePhoneDigits,
  onPressPhoneCountry,
  phoneEditable,
  onPressSave,
  saveLabel,
  saveDisabled,
  saveLoading,
}: EditContactsViewProps) {
  const onChangeLocationNoop = React.useCallback(() => {}, []);
  const dynamicStyles = React.useMemo(
    () =>
      StyleSheet.create({
        screen: {
          backgroundColor: screenBg,
        },
      }),
    [screenBg],
  );
  return (
    <View style={[styles.screen, dynamicStyles.screen]}>
      <AppHeader 
          backgroundColor={colorsConstants.mainColor.background}
          actionGlyphTint={colorsConstants.mainColor.text} 
      title={title} canGoBack onPressBack={onPressBack} />

      <View style={styles.content} testID="edit-contacts-form">
        <AppTextField
          testID="edit-contacts.name"
          label={nameLabel}
          value={nameValue}
          onChangeText={onChangeName}
          placeholder={namePlaceholder}
          status={nameStatus}
          errorText={nameErrorText}
          inputProps={{ autoCapitalize: 'words' }}
        />

        <AppTextField
          testID="edit-contacts.location"
          label={locationLabel}
          value={locationValue}
          placeholder={locationPlaceholder}
          onChangeText={onChangeLocationNoop}
          status={locationStatus}
          errorText={locationErrorText}
          mode="picker"
          onPress={onPressLocation}
        />

        <PhoneField
          label={phoneLabel}
          country={phoneCountry}
          digits={phoneDigits}
          onChangeDigits={onChangePhoneDigits}
          onPressCountry={onPressPhoneCountry}
          editable={phoneEditable}
          testIDPrefix="edit-contacts-phone"
        />

        <CtaButton
          testID="edit-contacts-save"
          label={saveLabel}
          onPress={onPressSave}
          variant="primarySolid"
          size="m"
          disabled={saveDisabled}
          loading={saveLoading}
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: s(16),
    paddingTop: vs(16),
    gap: vs(12),
  },
});

