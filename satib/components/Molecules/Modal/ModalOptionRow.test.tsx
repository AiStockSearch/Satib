import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { ModalOptionRow } from './ModalOptionRow';

describe('ModalOptionRow', () => {
  it('uses trailingText over trailingCount', () => {
    const { getByText } = render(
      <ModalOptionRow
        item={{ id: '1', label: 'Label', trailingText: 'TXT', trailingCount: 5, leading: { type: 'none' } }}
        onPress={jest.fn()}
      />,
    );
    expect(getByText('TXT')).toBeTruthy();
  });

  it('calls onPress with item id', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <ModalOptionRow item={{ id: 'x', label: 'X', leading: { type: 'none' } }} onPress={onPress} testID='row' />,
    );
    fireEvent.press(getByTestId('row'));
    expect(onPress).toHaveBeenCalledWith('x');
  });

  it('with suppressZeroCountDisabled: shows 0 and stays enabled', () => {
    const onPress = jest.fn();
    const { getByText, getByTestId } = render(
      <ModalOptionRow
        item={{
          id: 'z',
          label: 'Zero',
          trailingText: '0',
          leading: { type: 'none' },
          suppressZeroCountDisabled: true,
        }}
        onPress={onPress}
        testID='row'
      />,
    );
    expect(getByText('0')).toBeTruthy();
    fireEvent.press(getByTestId('row'));
    expect(onPress).toHaveBeenCalledWith('z');
  });

  it('without suppressZeroCountDisabled: numeric zero hides trailing and disables press', () => {
    const onPress = jest.fn();
    const { queryByText, getByTestId } = render(
      <ModalOptionRow
        item={{ id: 'z', label: 'Zero', trailingText: '0', leading: { type: 'none' } }}
        onPress={onPress}
        testID='row'
      />,
    );
    expect(queryByText('0')).toBeNull();
    fireEvent.press(getByTestId('row'));
    expect(onPress).not.toHaveBeenCalled();
  });
});
