import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppHeader } from '@/wrapper/AppHeader';
import { SettingsDescriptionText } from '@/components/Molecules/SettingsDescriptionText';
import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { DeleteAccountViewProps } from './DeleteAccount.types';

export const DeleteAccountView = memo(function DeleteAccountView({
  screenBg,
  title,
  description,
  onPressBack,
  deleteButtonLabel,
  onPressDeleteAccount,
}: DeleteAccountViewProps) {
  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]}>
      <AppHeader title={title} canGoBack onPressBack={onPressBack} />

      <View style={styles.content}>
        <SettingsDescriptionText text={description} variant='t' weight='light' />
        <Pressable testID='delete-account-open-modal' style={styles.deleteButton} onPress={onPressDeleteAccount}>
          <Typography variant='button' weight='medium' family='inter' style={styles.deleteButtonText}>
            {deleteButtonLabel}
          </Typography>
        </Pressable>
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
    gap: vs(16),
  },
  deleteButton: {
    minHeight: vs(56),
    borderRadius: 14,
    backgroundColor: '#DA354D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonText: {
    color: '#FFFFFF',
  },
});

