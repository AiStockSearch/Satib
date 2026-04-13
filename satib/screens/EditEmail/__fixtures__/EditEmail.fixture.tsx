/* eslint-disable lingui/no-unlocalized-strings */
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import { EditEmailView } from '../EditEmail.screen';

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppRestyleProvider forcedScheme='light'>
          <LinguiProvider>{children}</LinguiProvider>
        </AppRestyleProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const baseProps = {
  title: 'Изменить email-адрес',
  onPressBack: () => undefined,
  emailLabel: 'Email-адрес',
  emailValue: '',
  emailPlaceholder: 'example@mail.com',
  onChangeEmail: () => undefined,
  emailEditable: true,
  emailStatus: 'default' as const,
  emailErrorText: undefined,
  onPressSave: () => undefined,
  saveLabel: 'Сохранить',
  saveDisabled: false,
  saveLoading: false,
};

export default {
  Default: () => (
    <WithProviders>
      <EditEmailView {...baseProps} />
    </WithProviders>
  ),
  InvalidEmail: () => (
    <WithProviders>
      <EditEmailView
        {...baseProps}
        emailValue='bad-email'
        emailStatus='error'
        emailErrorText='Введите корректный email'
        saveDisabled
      />
    </WithProviders>
  ),
  Saving: () => (
    <WithProviders>
      <EditEmailView {...baseProps} emailValue='user@example.com' emailStatus='success' saveLoading />
    </WithProviders>
  ),
};

