import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { PrimaryCtaButton } from './PrimaryCtaButton';

describe('PrimaryCtaButton', () => {
  it('renders with default test id', () => {
    const { getByTestId, getByText } = render(
      <PrimaryCtaButton label='Вернуться' onPress={() => undefined} />
    );

    expect(getByTestId('primary-cta-button')).toBeTruthy();
    expect(getByText('Вернуться')).toBeTruthy();
  });

  it('calls onPress and supports custom test id', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <PrimaryCtaButton label='CTA' onPress={onPress} testID='cta-custom' />
    );

    fireEvent.press(getByTestId('cta-custom'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <PrimaryCtaButton label='CTA' onPress={onPress} testID='cta-disabled' disabled />
    );
    fireEvent.press(getByTestId('cta-disabled'));
    expect(onPress).toHaveBeenCalledTimes(0);
  });

  it('shows loader and blocks press when loading', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <PrimaryCtaButton label='CTA' onPress={onPress} testID='cta-loading' loading />
    );
    expect(getByTestId('cta-loading.loader')).toBeTruthy();
    fireEvent.press(getByTestId('cta-loading'));
    expect(onPress).toHaveBeenCalledTimes(0);
  });
});
