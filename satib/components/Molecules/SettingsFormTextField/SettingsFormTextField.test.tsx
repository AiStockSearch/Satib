/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { SettingsFormTextField } from './SettingsFormTextField';

describe('SettingsFormTextField', () => {
  it('renders label and value', () => {
    const { getByText, getByDisplayValue } = render(
      <SettingsFormTextField label='Имя' value='Иван' onChangeText={() => undefined} />
    );

    expect(getByText('Имя')).toBeTruthy();
    expect(getByDisplayValue('Иван')).toBeTruthy();
  });

  it('calls onChangeText on input change', () => {
    const onChangeText = jest.fn();
    const { getByDisplayValue } = render(
      <SettingsFormTextField label='Имя' value='Иван' onChangeText={onChangeText} />
    );

    fireEvent.changeText(getByDisplayValue('Иван'), 'Петр');
    expect(onChangeText).toHaveBeenCalledWith('Петр');
  });

  it('respects editable=false and testID', () => {
    const { getByTestId } = render(
      <SettingsFormTextField
        label='Email'
        value='user@test.com'
        onChangeText={() => undefined}
        editable={false}
        testID='settings-email'
      />
    );

    expect(getByTestId('settings-email').props.editable).toBe(false);
  });
});
