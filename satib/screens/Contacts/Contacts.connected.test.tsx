/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { ContactsScreen } from './Contacts.connected';

let capturedProps: any;

jest.mock('./Contacts.screen', () => ({
  ContactsView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

describe('Contacts.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  function renderScreen() {
    const navigation = {
      canGoBack: mockCanGoBack,
      goBack: mockGoBack,
      navigate: mockNavigate,
    } as any;

    return render(
      <LinguiProvider>
        <ContactsScreen navigation={navigation} route={{} as any} />
      </LinguiProvider>
    );
  }

  it('passes localized contacts vm and map caption', () => {
    mockCanGoBack.mockReturnValue(true);
    renderScreen();

    expect(capturedProps.vm.contacts.title).toBe('Контакты');
    expect(capturedProps.vm.contacts.items.length).toBeGreaterThanOrEqual(4);
    expect(capturedProps.vm.mapCaption).toBe('Ташкент • Узбекистан');
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);
    renderScreen();

    capturedProps.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('navigates to Home when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);
    renderScreen();

    capturedProps.onPressBack();
    expect(mockNavigate).toHaveBeenCalledWith('Home');
  });
});
