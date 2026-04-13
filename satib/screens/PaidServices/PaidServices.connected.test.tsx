/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { PaidServicesScreen } from './PaidServices.connected';

let capturedProps: import('./PaidServices.types').PaidServicesViewProps | undefined;

jest.mock('./PaidServices.screen', () => ({
  PaidServicesView: (props: import('./PaidServices.types').PaidServicesViewProps) => {
    capturedProps = props;
    return null;
  },
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: jest.fn(),
  }),
}));

jest.mock('@shopify/restyle', () => {
  const actual = jest.requireActual('@shopify/restyle');
  return {
    ...actual,
    useTheme: () => ({
      colors: {
        settingsScreenCanvas: '#f5f5f5',
      },
    }),
  };
});

describe('PaidServices.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes localized title and stub message', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <PaidServicesScreen />
      </LinguiProvider>,
    );

    expect(capturedProps?.title).toBe('Платные услуги');
    expect(capturedProps?.stubMessage).toBe('Здесь будет выбор пакетов и оплата (демо).');
    expect(capturedProps?.screenBg).toBe('#f5f5f5');
  });

  it('goBack when back pressed and canGoBack', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <PaidServicesScreen />
      </LinguiProvider>,
    );

    capturedProps?.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });
});
