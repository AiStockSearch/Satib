/* eslint-disable lingui/no-unlocalized-strings */
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import { RequisitesSettingsView } from './RequisitesSettings.screen';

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
  title: 'Реквизиты',
  onPressBack: () => undefined,

  labels: {
    companyName: 'Юридическое название компании',
    legalAddress: 'Юридический адрес',
    index: 'Индекс',
    region: 'Город, область',
    egghul: 'ЕГРЮЛ',
    inn: 'ИНН',
    contactPerson: 'Контактное лицо',
    phone: 'Номер телефона',
    email: 'Email-адрес',
  },
  values: {
    companyName: '',
    legalAddress: '',
    index: '',
    region: '',
    egghul: '',
    inn: '',
    contactPerson: '',
    email: '',
  },
  placeholders: {
    companyName: 'Например: ООО “Satib”',
    legalAddress: 'Например: Ташкент, ул. ...',
    index: '000000',
    region: 'Выберите город/область',
    egghul: 'Например: 1234567890',
    inn: 'Например: 123456789',
    contactPerson: 'Например: Иван Иванов',
    email: 'example@mail.com',
  },
  errors: {},
  onChangeField: () => undefined,
  onPressCityRegion: () => undefined,

  vatPayerLabel: 'Плательщик НДС',
  vatPayerChecked: false,
  onToggleVatPayer: () => undefined,

  phoneCountryId: 'uz' as const,
  phoneDigits: '',
  onChangePhoneDigits: () => undefined,
  onPressPhoneCountry: () => undefined,

  saveLabel: 'Сохранить',
  onPressSave: () => undefined,
  saveDisabled: false,
  saveLoading: false,
  submitResult: { attemptId: 0, ok: true as const },
  onBlurField: () => undefined,
};

export default {
  Default: () => (
    <WithProviders>
      <RequisitesSettingsView {...baseProps} />
    </WithProviders>
  ),
  WithErrors: () => (
    <WithProviders>
      <RequisitesSettingsView
        {...baseProps}
        errors={{
          companyName: 'Укажите название компании',
          region: 'Выберите местоположение',
          phone: 'Введите корректный номер телефона',
          email: 'Введите корректный email',
        }}
      />
    </WithProviders>
  ),
  Saving: () => (
    <WithProviders>
      <RequisitesSettingsView {...baseProps} saveLoading />
    </WithProviders>
  ),
  VatPayerOn: () => (
    <WithProviders>
      <RequisitesSettingsView {...baseProps} vatPayerChecked />
    </WithProviders>
  ),
};

