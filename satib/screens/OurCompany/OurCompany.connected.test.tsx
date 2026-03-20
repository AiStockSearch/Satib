import React from 'react';
import { render } from '@testing-library/react-native';

import { OurCompanyScreen } from './OurCompany.connected';

let capturedProps: any;

jest.mock('./OurCompany.screen', () => ({
  OurCompanyView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

describe('OurCompany.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('builds vm and passes it to view', () => {
    const navigation = {
      canGoBack: () => true,
      goBack: jest.fn(),
      navigate: jest.fn(),
    } as any;

    render(<OurCompanyScreen navigation={navigation} route={{} as any} />);

    expect(capturedProps).toBeTruthy();
    expect(capturedProps.vm.mapCaption).toBe('Ташкент • Узбекистан');
    expect(capturedProps.vm.requisitesTitle).toBe('Реквизиты ООО "Satib"');
    expect(capturedProps.vm.requisitesRows.length).toBeGreaterThan(0);
  });

  it('goBack called when canGoBack=true', () => {
    const navigation = {
      canGoBack: () => true,
      goBack: jest.fn(),
      navigate: jest.fn(),
    } as any;

    render(<OurCompanyScreen navigation={navigation} route={{} as any} />);
    capturedProps.onPressBack();

    expect(navigation.goBack).toHaveBeenCalledTimes(1);
    expect(navigation.navigate).not.toHaveBeenCalled();
  });

  it('navigate Home called when canGoBack=false', () => {
    const navigation = {
      canGoBack: () => false,
      goBack: jest.fn(),
      navigate: jest.fn(),
    } as any;

    render(<OurCompanyScreen navigation={navigation} route={{} as any} />);
    capturedProps.onPressBack();

    expect(navigation.navigate).toHaveBeenCalledTimes(1);
    expect(navigation.navigate).toHaveBeenCalledWith('Home');
  });
});

