/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { View } from 'react-native';

import { SettingsActionRow } from './SettingsActionRow';
import type { SettingsActionRowModel } from './SettingsActionRow.types';

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

describe('SettingsActionRow', () => {
  const baseProps = {
    separatorColor: 'hsla(0, 0%, 0%, 0.1)',
    showSeparator: false,
    iconColor: 'hsla(0, 0%, 0%, 0.75)',
    chevronColor: 'hsla(0, 0%, 0%, 0.35)',
  };

  it('renders root pressable with label and testID', () => {
    const row: SettingsActionRowModel = { id: 'x', label: 'Label', onPress: jest.fn() };
    const { getByTestId, getByText } = render(
      <SettingsActionRow {...baseProps} row={row} showSeparator={false} />
    );

    expect(getByTestId('settings-row-x')).toBeTruthy();
    expect(getByText('Label')).toBeTruthy();
  });

  it('does not crash on press when onPress is missing', () => {
    const row: SettingsActionRowModel = { id: 'disabled', label: 'Disabled', onPress: undefined };
    const { getByTestId } = render(<SettingsActionRow {...baseProps} row={row} showSeparator={false} />);

    expect(() => fireEvent.press(getByTestId('settings-row-disabled'))).not.toThrow();
  });

  it('calls onPress on press when enabled', () => {
    const onPress = jest.fn();
    const row: SettingsActionRowModel = { id: 'press', label: 'Press', onPress };

    const { getByTestId } = render(<SettingsActionRow {...baseProps} row={row} showSeparator={false} />);
    fireEvent.press(getByTestId('settings-row-press'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('renders value only when value is provided', () => {
    const onPress = jest.fn();
    const rowWithValue: SettingsActionRowModel = { id: 'v1', label: 'Row', value: '123', onPress };
    const rowWithoutValue: SettingsActionRowModel = { id: 'v2', label: 'Row', onPress };

    const r1 = render(<SettingsActionRow {...baseProps} row={rowWithValue} showSeparator={false} />);
    expect(r1.getByText('123')).toBeTruthy();

    const r2 = render(<SettingsActionRow {...baseProps} row={rowWithoutValue} showSeparator={false} />);
    expect(r2.queryByText('123')).toBeNull();
  });

  it('renders badge for badgeCount, including 0', () => {
    const row0: SettingsActionRowModel = { id: 'b0', label: 'Badge', badgeCount: 0, onPress: jest.fn() };
    const { getByTestId, getByText } = render(<SettingsActionRow {...baseProps} row={row0} showSeparator={false} />);

    expect(getByTestId('settings-badge-b0')).toBeTruthy();
    expect(getByText('0')).toBeTruthy();
  });

  it('adds separator view when showSeparator is true', () => {
    const row: SettingsActionRowModel = { id: 'sep', label: 'Sep', onPress: jest.fn() };

    const rFalse = render(<SettingsActionRow {...baseProps} row={row} showSeparator={false} />);
    const countFalse = rFalse.UNSAFE_getAllByType(View).length;

    const rTrue = render(<SettingsActionRow {...baseProps} row={row} showSeparator />);
    const countTrue = rTrue.UNSAFE_getAllByType(View).length;

    expect(countTrue - countFalse).toBe(1);
  });
});

