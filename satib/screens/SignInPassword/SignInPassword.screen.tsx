import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import type { SignInPasswordHandlers, SignInPasswordViewModel } from './SignInPassword.types';

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: s(20),
      paddingTop: vs(40),
      backgroundColor: colors.backgroundRegular,
    },
    title: {
      fontSize: ms(22),
      fontWeight: '700',
      color: colors.foregroundRegular,
      marginBottom: vs(8),
    },
    subtitle: {
      color: colors.foregroundRegular,
      opacity: 0.8,
      marginBottom: vs(20),
    },
    label: {
      color: colors.foregroundRegular,
      fontWeight: '600',
      marginBottom: vs(8),
    },
    input: {
      borderRadius: ms(10),
      paddingHorizontal: s(14),
      paddingVertical: vs(12),
      backgroundColor: colors.modalTextFieldInputBg,
      borderWidth: ms(1),
      borderColor: colors.borderSubtle,
      color: colors.foregroundRegular,
      marginBottom: vs(12),
    },
    error: {
      color: colors.errorPrimary,
      marginBottom: vs(12),
    },
    button: {
      borderRadius: ms(10),
      paddingHorizontal: s(16),
      paddingVertical: vs(12),
      backgroundColor: colors.authStubCtaBg,
      alignItems: 'center',
      marginTop: vs(8),
    },
    buttonDisabled: {
      opacity: 0.6,
    },
    buttonText: {
      color: colors.authStubCtaLabel,
      fontWeight: '700',
    },
    secondaryButton: {
      borderRadius: ms(10),
      paddingHorizontal: s(16),
      paddingVertical: vs(12),
      alignItems: 'center',
      marginTop: vs(10),
      borderWidth: ms(1),
      borderColor: colors.settingsRowSeparator,
    },
    secondaryButtonText: {
      color: colors.foregroundRegular,
      fontWeight: '700',
    },
  });
}

export function SignInPasswordScreen({
  vm,
  handlers,
  phoneValue,
  passwordValue,
}: {
  vm: SignInPasswordViewModel;
  handlers: SignInPasswordHandlers;
  phoneValue: string;
  passwordValue: string;
}) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{vm.title}</Text>
      <Text style={styles.subtitle}>{vm.subtitle}</Text>

      <Text style={styles.label}>{vm.phoneLabel}</Text>
      <TextInput
        testID='signInPassword.phoneInput'
        value={phoneValue}
        onChangeText={handlers.onChangePhone}
        placeholder={vm.phonePlaceholder}
        placeholderTextColor={theme.colors.modalTextFieldPlaceholder}
        keyboardType='phone-pad'
        autoCapitalize='none'
        style={styles.input}
      />

      <Text style={styles.label}>{vm.passwordLabel}</Text>
      <TextInput
        testID='signInPassword.passwordInput'
        value={passwordValue}
        onChangeText={handlers.onChangePassword}
        placeholder={vm.passwordPlaceholder}
        placeholderTextColor={theme.colors.modalTextFieldPlaceholder}
        secureTextEntry
        autoCapitalize='none'
        style={styles.input}
      />

      {vm.errorMessage ? <Text style={styles.error}>{vm.errorMessage}</Text> : null}

      <Pressable
        testID='signInPassword.submitButton'
        accessibilityRole='button'
        style={[styles.button, vm.isSubmitting ? styles.buttonDisabled : undefined]}
        disabled={vm.isSubmitting}
        onPress={handlers.onSubmit}
      >
        <Text style={styles.buttonText}>{vm.submitLabel}</Text>
      </Pressable>

      <Pressable
        testID='signInPassword.smsButton'
        accessibilityRole='button'
        style={styles.secondaryButton}
        onPress={handlers.onPressSms}
      >
        <Text style={styles.secondaryButtonText}>{vm.switchToSmsLabel}</Text>
      </Pressable>
    </View>
  );
}

