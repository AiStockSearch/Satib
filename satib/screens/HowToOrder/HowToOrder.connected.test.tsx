/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { HowToOrderScreen } from './HowToOrder.connected';

let capturedProps: any;

jest.mock('./HowToOrder.screen', () => ({
  HowToOrderView: (props: any) => {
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

describe('HowToOrder.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes localized copy for title and support block', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <HowToOrderScreen />
      </LinguiProvider>
    );

    expect(capturedProps.title).toBe('Как сделать заказ');
    expect(capturedProps.supportTitle).toBe('Не нашли ответ?');
    expect(capturedProps.supportButtonLabel).toBe('Служба поддержки');
    expect(typeof capturedProps.supportDescription).toBe('string');
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <HowToOrderScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('navigates to Home when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <HowToOrderScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();
    expect(mockNavigate).toHaveBeenCalledWith('Home');
  });
});
