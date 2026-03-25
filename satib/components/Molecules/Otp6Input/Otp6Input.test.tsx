import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import { Otp6Input } from './Otp6Input';

describe('Otp6Input', () => {
  it('limits to 6 digits and strips non-digits (paste)', () => {
    const onChange = jest.fn();
    const { getByTestId } = renderWithRestyle(<Otp6Input value='' onChange={onChange} testIDPrefix='otp' />);

    fireEvent.changeText(getByTestId('otp.input.0'), '12a34-56-78');

    expect(onChange).toHaveBeenLastCalledWith('123456');
  });
});

