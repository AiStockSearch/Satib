import React from 'react';
import { render } from '@testing-library/react-native';

import { PolicyScreen } from './Policy.connected';

let capturedProps: any;

jest.mock('./Policy.screen', () => ({
  PolicyView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

describe('Policy.connected', () => {
  it('goBack when canGoBack=true', () => {
    const navigation = {
      canGoBack: () => true,
      goBack: jest.fn(),
      navigate: jest.fn(),
    } as any;

    render(<PolicyScreen navigation={navigation} route={{ key: 'Policy', name: 'Policy', params: undefined } as never} />);

    capturedProps.onPressBack();

    expect(navigation.goBack).toHaveBeenCalledTimes(1);
    expect(navigation.navigate).not.toHaveBeenCalled();
  });

  it('navigate Home when canGoBack=false', () => {
    const navigation = {
      canGoBack: () => false,
      goBack: jest.fn(),
      navigate: jest.fn(),
    } as any;

    render(<PolicyScreen navigation={navigation} route={{ key: 'Policy', name: 'Policy', params: undefined } as never} />);

    capturedProps.onPressBack();

    expect(navigation.navigate).toHaveBeenCalledWith('Home');
    expect(navigation.goBack).not.toHaveBeenCalled();
  });
});

