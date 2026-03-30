import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import type { SignInSmsStartHandlers, SignInSmsStartViewModel } from './SignInSmsStart.types';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { AuthSegmentedTabs } from '@/components/Molecules/AuthSegmentedTabs';
import { PhoneField } from '@/components/Molecules/PhoneField';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { PhoneCountry } from '@/utils/phone';
import { HOME_HEADER_CHROME_BG } from '../Home/Home.screen';

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: s(24),
      paddingTop: vs(28),
      justifyContent: 'flex-start',
    },
    ctaWrap: { marginTop: vs(18) },
  });
}

export function SignInSmsStartScreen({
  vm,
  handlers,
  country,
  phoneDigits,
}: {
  vm: SignInSmsStartViewModel;
  handlers: SignInSmsStartHandlers;
  country: PhoneCountry;
  phoneDigits: string;
}) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingTop: vs(28) + insets.top }]}>
      <AuthSegmentedTabs
        activeId={vm.mode}
        leftLabel={vm.tabLoginLabel}
        rightLabel={vm.tabRegisterLabel}
        onChange={handlers.onChangeMode}
        testIDPrefix='auth-tabs'
      />

      <PhoneField
        label={vm.phoneLabel}
        country={country}
        digits={phoneDigits}
        onChangeDigits={handlers.onChangePhone}
        onPressCountry={handlers.onPressCountry}
        errorMessage={vm.errorMessage}
        testIDPrefix='signInSmsStart.phoneField'
      />

      <View style={styles.ctaWrap}>
        <CtaButton
          testID='signInSmsStart.submitButton'
          label={vm.submitLabel}
          onPress={handlers.onSubmit}
          disabled={vm.isSubmitting}
          variant='primarySolid'
          loading={vm.isSubmitting}
          size='m'
        />
      </View>
    </View>
  );
}

