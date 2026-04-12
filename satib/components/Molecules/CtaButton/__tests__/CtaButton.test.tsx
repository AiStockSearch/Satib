import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { fireEvent } from '@testing-library/react-native';

import { CtaButton } from '../CtaButton';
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

  it('marks loader as not separately accessible (merged into button)', () => {
    const { getByTestId } = renderWithRestyle(
      <CtaButton label='CTA' onPress={jest.fn()} testID='cta-loader-a11y' loading />
    );
    expect(getByTestId('cta-loader-a11y.loader').props.accessible).toBe(false);
  });

  it('forwards custom accessibilityLabel to the pressable', () => {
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

  it('uses label as default accessibilityLabel', () => {
    const { getByLabelText } = renderWithRestyle(
      <CtaButton label='Only label' onPress={() => undefined} testID='cta-a11y-default' />
    );
    expect(getByLabelText('Only label')).toBeTruthy();
  });

  it('exposes a single accessibility node for the default label (no duplicate from inner text)', () => {
    const { queryAllByLabelText } = renderWithRestyle(
      <CtaButton label='UniqueA11yLabel' onPress={jest.fn()} testID='cta-single-a11y' />
    );
    expect(queryAllByLabelText('UniqueA11yLabel')).toHaveLength(1);
  });

  it('renders left and right slots', () => {
    const { getByTestId } = renderWithRestyle(
      <CtaButton
        label='Mid'
        onPress={jest.fn()}
        testID='cta-slots'
        leftSlot={<Text testID='left-marker'>L</Text>}
        rightSlot={<Text testID='right-marker'>R</Text>}
      />
    );
    expect(getByTestId('left-marker')).toBeTruthy();
    expect(getByTestId('right-marker')).toBeTruthy();
  });

  it('applies fullWidth to the pressable root style', () => {
    const { getByTestId } = renderWithRestyle(
      <CtaButton label='Wide' onPress={jest.fn()} testID='cta-fw' fullWidth />
    );
    const pressable = getByTestId('cta-fw');
    const styleFn = pressable.props.style;
    const flat = StyleSheet.flatten(
      typeof styleFn === 'function' ? styleFn({ pressed: false }) : styleFn
    );
    expect(flat.width).toBe('100%');
  });

  it('applies flex to the pressable root style', () => {
    const { getByTestId } = renderWithRestyle(
      <CtaButton label='Flex' onPress={jest.fn()} testID='cta-flex' flex />
    );
    const pressable = getByTestId('cta-flex');
    const styleFn = pressable.props.style;
    const flat = StyleSheet.flatten(
      typeof styleFn === 'function' ? styleFn({ pressed: false }) : styleFn
    );
    expect(flat.flex).toBe(1);
  });
});
