/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { SettingsFormCheckboxRow } from './SettingsFormCheckboxRow';

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

describe('SettingsFormCheckboxRow', () => {
  it('renders label and checkbox role', () => {
    const { getByText, getByTestId } = render(
      <SettingsFormCheckboxRow
        label='Чекбокс'
        checked={false}
        onToggle={() => undefined}
        testID='settings-checkbox'
      />
    );

    expect(getByText('Чекбокс')).toBeTruthy();
    expect(getByTestId('settings-checkbox').props.accessibilityRole).toBe('checkbox');
  });

  it('calls onToggle on press', () => {
    const onToggle = jest.fn();
    const { getByTestId } = render(
      <SettingsFormCheckboxRow
        label='Toggle'
        checked
        onToggle={onToggle}
        testID='settings-checkbox-toggle'
      />
    );

    fireEvent.press(getByTestId('settings-checkbox-toggle'));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });
});
