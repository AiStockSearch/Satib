import React, { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import type { SignInSmsConfirmHandlers, SignInSmsConfirmViewModel } from './SignInSmsConfirm.types';
import { Otp6Input } from '@/components/Molecules/Otp6Input';
import { PrimaryCtaButton } from '@/components/Molecules/PrimaryCtaButton';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';
import { buildBackChevronXml } from '@/wrapper/AppHeader/parts/AppHeaderLeftBack';
import { Typography } from '@/components/Typography';

function createStyles(colors: AppRestyleTheme['colors'], insetTop: number) {
  return StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: s(24),
      paddingTop: vs(28) + insetTop,
      backgroundColor: colors.backgroundSurface,
    },
    headerTextWrap: {
      marginHorizontal: s(24),
    },
    backButton: {
      position: 'absolute',
      top: insetTop + vs(22),
      left: s(20),
      borderWidth: ms(1),
      borderColor: colors.advertisementListItemHintBorder,
      width: vs(28),
      height: vs(28),
      borderRadius: ms(8),
      backgroundColor: colors.advertisementListItemHintBorder,
      justifyContent: 'center',
      alignItems: 'center',
    },
    title: {
      color: colors.foregroundRegular,
      marginBottom: vs(10),
      textAlign: 'center',
      fontSize: ms(22),
      lineHeight: vs(24),
    },
    subtitle: {
      color: colors.foregroundRegular,
      opacity: 0.8,
      marginBottom: vs(22),
      flexWrap: 'wrap' as const,
      textAlign: 'center',
      fontSize: ms(14),
      lineHeight: vs(16),
    },
    hint: {
      color: colors.foregroundRegular,
      opacity: 0.55,
      marginTop: vs(10),
      textAlign: 'center',
      fontSize: ms(12),
      lineHeight: vs(14),
    },
    error: {
      color: colors.errorPrimary,
      marginTop: vs(14),
      textAlign: 'center',
      fontSize: ms(12),
      lineHeight: vs(14),
    },
    timerWrap: {
      marginTop: vs(14),
      alignItems: 'center',
    },
    timerChip: {
      paddingHorizontal: s(12),
      paddingVertical: vs(6),
      borderRadius: ms(10),
      backgroundColor: colors.advertisementListItemHintBorder,
    },
    timerText: {
      color: colors.foregroundRegular,
      opacity: 0.8,
      fontSize: ms(12),
      lineHeight: vs(14),
    },
    ctaWrap: { gap: vs(8), marginTop: vs(22) },
  });
}

export function SignInSmsConfirmScreen({
  vm,
  handlers,
  codeValue,
}: {
  vm: SignInSmsConfirmViewModel;
  handlers: SignInSmsConfirmHandlers;
  codeValue: string;
}) {
  const theme = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(theme.colors, insets.top), [insets.top, theme.colors]);
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.backButton}
        onPress={handlers.onPressBack}
        accessibilityRole='button'
        testID='signInSmsConfirm.backButton'
      >
        <SvgXml xml={buildBackChevronXml(theme.colors.foregroundRegular)} />
      </Pressable>

      <View style={styles.headerTextWrap}>
        <Typography variant='heading2' weight='bold' style={styles.title}>
          {vm.title}
        </Typography>
        <Typography variant='body' style={styles.subtitle}>
          {vm.subtitle}
        </Typography>
      </View>

      <Otp6Input
        testIDPrefix='signInSmsConfirm.otp'
        value={codeValue}
        onChange={handlers.onChangeCode}
        disabled={vm.isSubmitting}
      />

      {vm.hintMessage ? (
        <Typography variant='caption' style={styles.hint} testID='signInSmsConfirm.hint'>
          {vm.hintMessage}
        </Typography>
      ) : null}

      {vm.errorMessage ? (
        <Typography variant='caption' style={styles.error}>
          {vm.errorMessage}
        </Typography>
      ) : null}

      <View style={styles.timerWrap}>
        <View style={styles.timerChip} testID='signInSmsConfirm.timerChip'>
          <Typography variant='caption' weight='semibold' style={styles.timerText}>
            {vm.resendTimerLabel}
          </Typography>
        </View>

      </View>

      <View style={styles.ctaWrap}>
        {!vm.resendDisabled ? (
          <PrimaryCtaButton
            testID='signInSmsConfirm.resendButton'
            label={vm.resendLabel}
            onPress={handlers.onResend}
            disabled={vm.resendDisabled}
            loading={vm.isResending}
            palette='grey'
          />
        ) : null}

        <PrimaryCtaButton
          testID='signInSmsConfirm.submitButton'
          label={vm.submitLabel}
          onPress={handlers.onSubmit}
          disabled={vm.submitDisabled}
          palette='blue'
          loading={vm.isSubmitting}
        />
      </View>
    </View>
  );
}

