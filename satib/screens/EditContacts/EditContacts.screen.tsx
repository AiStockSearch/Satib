import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppHeader } from '@/wrapper/AppHeader';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { SettingsFormSelectRow } from '@/components/Molecules/SettingsFormSelectRow';
import { SettingsFormTextField } from '@/components/Molecules/SettingsFormTextField';
import { s, vs } from '@/utils/scale';

import type { EditContactsViewProps } from './EditContacts.types';

export const EditContactsView = memo(function EditContactsView({
  screenBg,
  title,
  onPressBack,
  nameLabel,
  nameValue,
  onChangeName,
  locationLabel,
  locationValue,
  onPressLocation,
  phoneLabel,
  phoneValue,
  onPressSave,
  saveLabel,
}: EditContactsViewProps) {
  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]}>
      <AppHeader title={title} canGoBack onPressBack={onPressBack} />

      <View style={styles.content} testID='edit-contacts-form'>
        <SettingsFormTextField
          label={nameLabel}
          value={nameValue}
          onChangeText={onChangeName}
          placeholder=''
          inputBackgroundColor='#FFFFFF'
          autoCapitalize='words'
        />

        <SettingsFormSelectRow
          label={locationLabel}
          value={locationValue}
          placeholder=''
          onPress={onPressLocation}
          testID='edit-contacts-location'
          containerBackgroundColor='#FFFFFF'
          valueTextColor='rgba(0,0,0,0.65)'
          chevronRotateDeg='90deg'
        />

        <SettingsFormTextField
          label={phoneLabel}
          value={phoneValue}
          onChangeText={() => undefined}
          placeholder=''
          editable={false}
          inputBackgroundColor='#FFFFFF'
          inputTextColor='rgba(0,0,0,0.65)'
        />

        <CtaButton
          testID='edit-contacts-save'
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
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: s(16),
    paddingTop: vs(16),
    gap: vs(12),
  },
});

