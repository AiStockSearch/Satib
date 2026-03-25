/* eslint-disable lingui/no-unlocalized-strings */
import React, { type ReactElement } from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

import { SettingsFormCheckboxRow } from './SettingsFormCheckboxRow';

function renderCheckbox(ui: ReactElement) {
  return render(<AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>);
}

describe('SettingsFormCheckboxRow', () => {
  it('renders label and checkbox role', () => {
    const { getByText, getByTestId } = renderCheckbox(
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
    const { getByTestId } = renderCheckbox(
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
