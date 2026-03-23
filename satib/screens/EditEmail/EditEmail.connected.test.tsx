/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { EditEmailScreen } from './EditEmail.connected';

let capturedProps: any;

jest.mock('./EditEmail.screen', () => ({
  EditEmailView: (props: any) => {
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

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

describe('EditEmail.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <EditEmailScreen />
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
        <EditEmailScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();

    expect(mockNavigate).toHaveBeenCalledWith('Home');
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('passes localized title/labels and default email value to view', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <EditEmailScreen />
      </LinguiProvider>
    );

    expect(capturedProps.title).toBe('Изменить email-адрес');
    expect(capturedProps.emailLabel).toBe('Email-адрес');
    expect(capturedProps.saveLabel).toBe('Сохранить');
    expect(capturedProps.emailValue).toBe('viktoriia.kravchenko@gmail.com');
  });
});

