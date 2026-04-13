/* eslint-disable lingui/no-unlocalized-strings */
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import { appRestyleThemeLight } from '@/theme/restyleTheme';
import { getPhoneCountry } from '@/utils/phone';

import { EditContactsView } from '../EditContacts.screen';

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppRestyleProvider forcedScheme="light">
          <LinguiProvider>{children}</LinguiProvider>
        </AppRestyleProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const baseProps = {
  screenBg: appRestyleThemeLight.colors.settingsScreenCanvas,
  title: 'Контактные данные',
  onPressBack: () => undefined,
  nameLabel: 'Имя',
  nameValue: '',
  namePlaceholder: 'Введите имя',
  onChangeName: () => undefined,
  nameStatus: 'default' as const,
  nameErrorText: undefined,
  locationLabel: 'Ваше местоположение',
  locationValue: '',
  locationPlaceholder: 'Выберите местоположение',
  onPressLocation: () => undefined,
  locationStatus: 'default' as const,
  locationErrorText: undefined,
  phoneLabel: 'Ваш контактный номер',
  phoneCountry: getPhoneCountry('uz'),
  phoneDigits: '',
  onChangePhoneDigits: () => undefined,
  onPressPhoneCountry: () => undefined,
  phoneEditable: true,
  onPressSave: () => undefined,
  saveLabel: 'Сохранить',
  saveDisabled: false,
  saveLoading: false,
};

export default {
  Default: () => (
    <WithProviders>
      <EditContactsView {...baseProps} />
    </WithProviders>
  ),
  Filled: () => (
    <WithProviders>
      <EditContactsView
        {...baseProps}
        nameValue="Виктор Андреев"
        nameStatus="success"
        locationValue="Ташкент"
        locationStatus="success"
        phoneDigits="901234567"
      />
    </WithProviders>
  ),
  WithErrors: () => (
    <WithProviders>
      <EditContactsView
        {...baseProps}
        nameStatus="error"
        nameErrorText="Заполните имя или местоположение"
        locationStatus="error"
        locationErrorText="Заполните имя или местоположение"
        saveDisabled
      />
    </WithProviders>
  ),
  Saving: () => (
    <WithProviders>
      <EditContactsView
        {...baseProps}
        nameValue="Виктор Андреев"
        nameStatus="success"
        phoneDigits="901234567"
        saveLoading
      />
    </WithProviders>
  ),
};

