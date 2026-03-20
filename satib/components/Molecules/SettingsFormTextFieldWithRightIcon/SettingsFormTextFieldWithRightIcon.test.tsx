/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { SettingsFormTextFieldWithRightIcon } from './SettingsFormTextFieldWithRightIcon';

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

describe('SettingsFormTextFieldWithRightIcon', () => {
  it('renders label, value and icon', () => {
    const { getByText, getByDisplayValue, getByTestId } = render(
      <SettingsFormTextFieldWithRightIcon
        label='Логин'
        value='user'
        onChangeText={() => undefined}
        rightIcon={{ name: 'person', size: 16, tintColor: '#000', testID: 'right-icon' }}
      />
    );

    expect(getByText('Логин')).toBeTruthy();
    expect(getByDisplayValue('user')).toBeTruthy();
    expect(getByTestId('right-icon')).toBeTruthy();
  });

  it('calls onChangeText on input change', () => {
    const onChangeText = jest.fn();
    const { getByDisplayValue } = render(
      <SettingsFormTextFieldWithRightIcon
        label='Email'
        value='a@a.com'
        onChangeText={onChangeText}
        rightIcon={{ name: 'envelope', size: 16, tintColor: '#000' }}
      />
    );

    fireEvent.changeText(getByDisplayValue('a@a.com'), 'b@b.com');
    expect(onChangeText).toHaveBeenCalledWith('b@b.com');
  });

  it('does not render icon when icon name is empty', () => {
    const { queryByTestId, getByTestId } = render(
      <SettingsFormTextFieldWithRightIcon
        label='Без иконки'
        value=''
        onChangeText={() => undefined}
        inputTestID='input-no-icon'
        editable={false}
        rightIcon={{ name: '', size: 16, tintColor: '#000', testID: 'empty-icon' }}
      />
    );

    expect(getByTestId('input-no-icon').props.editable).toBe(false);
    expect(queryByTestId('empty-icon')).toBeNull();
  });
});
