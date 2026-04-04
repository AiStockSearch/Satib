/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { SettingsDescriptionText } from './SettingsDescriptionText';

describe('SettingsDescriptionText', () => {
  it('renders text with default props', () => {
    const { getByText, getByTestId } = render(
      <SettingsDescriptionText text='Описание' testID='settings-description' />
    );

    expect(getByTestId('settings-description')).toBeTruthy();
    expect(getByText('Описание')).toBeTruthy();
  });

  it('applies custom variant, weight and color safely', () => {
    const { getByText } = render(
      <SettingsDescriptionText
        text='Кастом'
        variant='span'
        weight='medium'
        color={appRestyleThemeLight.colors.body}
      />
    );

    expect(getByText('Кастом')).toBeTruthy();
  });
});
