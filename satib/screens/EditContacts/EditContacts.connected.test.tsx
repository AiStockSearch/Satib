/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { EditContactsScreen } from './EditContacts.connected';

let capturedProps: any;

jest.mock('./EditContacts.screen', () => ({
  EditContactsView: (props: any) => {
    capturedProps = props;
    return null;
  },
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

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

describe('EditContacts.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <EditContactsScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();

    expect(mockGoBack).toHaveBeenCalledTimes(1);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('navigate Home when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <EditContactsScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();

    expect(mockNavigate).toHaveBeenCalledWith('Home');
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('passes localized title/description to view', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <EditContactsScreen />
      </LinguiProvider>
    );

    expect(capturedProps.title).toBe('Контактные данные');
    expect(capturedProps.nameLabel).toBe('Имя');
    expect(capturedProps.locationLabel).toBe('Ваше местоположение');
    expect(capturedProps.phoneLabel).toBe('Ваш контактный номер');
    expect(capturedProps.saveLabel).toBe('Сохранить');
    expect(capturedProps.nameValue).toBe('Виктор Андреев');
    expect(capturedProps.locationValue).toBe('Адижан');
    expect(capturedProps.phoneValue).toBe('+998-71-120-55-00');
  });
});

