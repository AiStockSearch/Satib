import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { ModalButton } from './ModalButton';

describe('ModalButton', () => {
  it('calls onPress when enabled', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(<ModalButton label='Submit' onPress={onPress} testID='btn' />);
    fireEvent.press(getByTestId('btn'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(<ModalButton label='Submit' onPress={onPress} disabled testID='btn' />);
    fireEvent.press(getByTestId('btn'));
    expect(onPress).not.toHaveBeenCalled();
  });
});
