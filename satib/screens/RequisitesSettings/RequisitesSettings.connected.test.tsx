/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import { RequisitesSettingsScreen } from './RequisitesSettings.connected';

let capturedProps: any;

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

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    renderConnected();

    capturedProps.onPressBack();

    expect(mockGoBack).toHaveBeenCalledTimes(1);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('navigate Home when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);

    renderConnected();

    capturedProps.onPressBack();

    expect(mockNavigate).toHaveBeenCalledWith('Home');
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('passes localized labels and initial values to view', () => {
    mockCanGoBack.mockReturnValue(false);

    renderConnected();

    expect(capturedProps.title).toBe('Реквизиты');
    expect(capturedProps.companyNameLabel).toBe('Юридическое название компании');
    expect(capturedProps.cityRegionLabel).toBe('Город, область');
    expect(capturedProps.vatPayerLabel).toBe('Плательщик НДС');
    expect(capturedProps.emailLabel).toBe('Email-адрес');
    expect(capturedProps.saveLabel).toBe('Сохранить');

    expect(capturedProps.companyNameValue).toBe('');
    expect(capturedProps.emailValue).toBe('');
    expect(capturedProps.phoneValue).toBe('+998 (XX) XXX-XX-XX');
  });
});
