/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import { RequisitesSettingsScreen } from './RequisitesSettings.connected';

let capturedProps: any;

jest.mock('./useRequisitesSettingsFlow', () => ({
  useRequisitesSettingsFlow: () => ({
    viewProps: {
      title: 'Реквизиты',
      onPressBack: jest.fn(),
      labels: {
        companyName: 'Юридическое название компании',
        legalAddress: 'Юридический адрес',
        index: 'Индекс',
        region: 'Город, область',
        egghul: 'Егрул',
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
        companyName: '',
        legalAddress: '',
        index: '',
        region: '',
        egghul: '',
        inn: '',
        contactPerson: '',
        email: '',
      },
      errors: {},
      onChangeField: jest.fn(),
      onPressCityRegion: jest.fn(),
      vatPayerLabel: 'Плательщик НДС',
      vatPayerChecked: false,
      onToggleVatPayer: jest.fn(),
      phoneCountryId: 'uz',
      phoneDigits: '',
      onChangePhoneDigits: jest.fn(),
      onPressPhoneCountry: jest.fn(),
      saveLabel: 'Сохранить',
      onPressSave: jest.fn(),
      saveDisabled: false,
      saveLoading: false,
      submitResult: { attemptId: 0, ok: true },
      onBlurField: jest.fn(),
    },
    modals: {
      saved: { visible: false, show: jest.fn(), hide: jest.fn() },
      forbidden: { visible: false, show: jest.fn(), hide: jest.fn() },
      saveError: { visible: false, show: jest.fn(), hide: jest.fn() },
      location: { visible: false, show: jest.fn(), hide: jest.fn() },
      phoneFlag: { visible: false, onClose: jest.fn(), onSelect: jest.fn() },
    },
    form: { region: '' },
    handlers: { onSelectLocation: jest.fn(), saveErrorMessage: '' },
  }),
}));

jest.mock('./RequisitesSettings.screen', () => ({
  RequisitesSettingsView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));
jest.mock('@/components/Modal/StatusModal', () => ({
  StatusModal: () => null,
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
}));

function renderConnected() {
  return render(
    <AppRestyleProvider forcedScheme='light'>
      <LinguiProvider>
        <RequisitesSettingsScreen />
      </LinguiProvider>
    </AppRestyleProvider>
  );
}

describe('RequisitesSettings.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes localized labels and initial values to view', () => {
    renderConnected();

    expect(capturedProps.title).toBe('Реквизиты');
    expect(capturedProps.labels.companyName).toBe('Юридическое название компании');
    expect(capturedProps.labels.region).toBe('Город, область');
    expect(capturedProps.vatPayerLabel).toBe('Плательщик НДС');
    expect(capturedProps.labels.email).toBe('Email-адрес');
    expect(capturedProps.saveLabel).toBe('Сохранить');

    expect(capturedProps.values.companyName).toBe('');
    expect(capturedProps.values.email).toBe('');
    expect(capturedProps.phoneCountryId).toBe('uz');
    expect(capturedProps.phoneDigits).toBe('');

    expect(capturedProps.errors.companyName).toBeUndefined();
    expect(capturedProps.errors.region).toBeUndefined();
  });
});
