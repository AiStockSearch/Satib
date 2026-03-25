import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppHeader } from '@/wrapper/AppHeader';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { SettingsFormTextFieldWithRightIcon } from '@/components/Molecules/SettingsFormTextFieldWithRightIcon';
import { s, vs } from '@/utils/scale';

import type { EditEmailViewProps } from './EditEmail.types';

export const EditEmailView = memo(function EditEmailView({
  screenBg,
  title,
  onPressBack,
  emailLabel,
  emailValue,
  onChangeEmail,
  saveLabel,
  onPressSave,
}: EditEmailViewProps) {
  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]}>
      <AppHeader title={title} canGoBack onPressBack={onPressBack} />

      <View style={styles.content} testID='edit-email-form'>
        <SettingsFormTextFieldWithRightIcon
          label={emailLabel}
          value={emailValue}
          onChangeText={onChangeEmail}
          placeholder=''
          autoCorrect={false}
          autoCapitalize='none'
          inputTestID='edit-email-input'
          inputBackgroundColor='#FFFFFF'
          inputTextColor='#232325'
          labelToRowGap={vs(12)}
          rightIcon={{
            testID: 'edit-email-check',
            name: 'checkmark.square.fill',
            size: s(18),
            tintColor: '#6EC684',
          }}
        />

        <CtaButton
          testID='edit-email-save'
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

