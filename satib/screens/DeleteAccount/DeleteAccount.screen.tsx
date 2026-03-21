import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/AppHeader';
import { SettingsDescriptionText } from '@/components/Molecules/SettingsDescriptionText';
import { s, vs } from '@/utils/scale';

import type { DeleteAccountViewProps } from './DeleteAccount.types';

export const DeleteAccountView = memo(function DeleteAccountView({
  screenBg,
  title,
  description,
  onPressBack,
}: DeleteAccountViewProps) {
  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]}>
      <AppHeader title={title} canGoBack onPressBack={onPressBack} />

      <View style={styles.content}>
        <SettingsDescriptionText text={description} variant='t' weight='light' />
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
  },
});

