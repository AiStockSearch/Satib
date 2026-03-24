/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { PaymentsScreen } from './Payments.connected';

let capturedProps: any;

jest.mock('./Payments.screen', () => ({
  PaymentsView: (props: any) => {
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

describe('Payments.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes localized header, filter label and mock items', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <PaymentsScreen />
      </LinguiProvider>
    );

    expect(capturedProps.headerTitle).toBe('Платежи');
    expect(capturedProps.filterLabel).toBe('Сортировать по');
    expect(capturedProps.filterDescription).toBe('Новые');
    expect(capturedProps.items).toHaveLength(6);
  });

  it('updates filter label after selecting sorting option', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <PaymentsScreen />
      </LinguiProvider>
    );

    act(() => {
      capturedProps.onSelectSorting('old');
    });
    expect(capturedProps.filterDescription).toBe('Старые');
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <PaymentsScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('navigates to Profile when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <PaymentsScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();
    expect(mockNavigate).toHaveBeenCalledWith('Profile');
  });
});
