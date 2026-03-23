import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { ModalState } from './ModalState';

describe('ModalState', () => {
  it('renders loading indicator for loading state', () => {
    const { getByTestId } = render(<ModalState kind='loading' testIDPrefix='state' />);
    expect(getByTestId('state-loading')).toBeTruthy();
  });

  it('renders retry only for error with handler', () => {
    const onRetry = jest.fn();
    const { getByTestId } = render(<ModalState kind='error' onRetry={onRetry} testIDPrefix='state' />);
    fireEvent.press(getByTestId('state-retry'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
