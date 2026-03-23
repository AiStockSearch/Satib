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
});
