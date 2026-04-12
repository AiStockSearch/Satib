import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { CtaButton } from './CtaButton';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

describe('CtaButton', () => {
  it('renders with default test id', () => {
    const { getByTestId, getByText } = renderWithRestyle(
      <CtaButton label='Продолжить' onPress={() => undefined} />
    );
    expect(getByTestId('cta-button')).toBeTruthy();
    expect(getByText('Продолжить')).toBeTruthy();
  });

  it('calls onPress and supports custom test id', () => {
    const onPress = jest.fn();
    const { getByTestId } = renderWithRestyle(
      <CtaButton label='CTA' onPress={onPress} testID='cta-custom' variant='primary' />
    );
    fireEvent.press(getByTestId('cta-custom'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    const onPress = jest.fn();
    const { getByTestId } = renderWithRestyle(
      <CtaButton label='CTA' onPress={onPress} testID='cta-disabled' disabled />
    );
    fireEvent.press(getByTestId('cta-disabled'));
    expect(onPress).toHaveBeenCalledTimes(0);
  });

  it('shows loader and blocks press when loading', () => {
    const onPress = jest.fn();
    const { getByTestId } = renderWithRestyle(
      <CtaButton label='CTA' onPress={onPress} testID='cta-loading' loading />
    );
    expect(getByTestId('cta-loading.loader')).toBeTruthy();
    fireEvent.press(getByTestId('cta-loading'));
    expect(onPress).toHaveBeenCalledTimes(0);
  });

  it('forwards accessibilityLabel to the pressable', () => {
    const { getByLabelText } = renderWithRestyle(
      <CtaButton
        label='Visible'
        onPress={() => undefined}
        testID='cta-a11y'
        accessibilityLabel='Submit form'
      />
    );
    expect(getByLabelText('Submit form')).toBeTruthy();
  });
});

