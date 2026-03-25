/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

import { SettingsFormSelectRow } from './SettingsFormSelectRow';

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

function renderRow(ui: React.ReactElement) {
  return render(<AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>);
}

describe('SettingsFormSelectRow', () => {
  it('renders label and value', () => {
    const { getByText } = renderRow(
      <SettingsFormSelectRow label='Страна' value='Казахстан' onPress={() => undefined} />
    );

    expect(getByText('Страна')).toBeTruthy();
    expect(getByText('Казахстан')).toBeTruthy();
  });

  it('renders placeholder when value is empty', () => {
    const { getByText } = render(
      <SettingsFormSelectRow
        label='Страна'
        value=''
        placeholder='Выберите страну'
        onPress={() => undefined}
      />
    );

    expect(getByText('Выберите страну')).toBeTruthy();
  });

  it('calls onPress and has button role', () => {
    const onPress = jest.fn();
    const { getByTestId } = renderRow(
      <SettingsFormSelectRow
        label='Страна'
        value='Казахстан'
        onPress={onPress}
        testID='settings-select-country'
      />
    );

    const node = getByTestId('settings-select-country');
    fireEvent.press(node);
    expect(node.props.accessibilityRole).toBe('button');
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
