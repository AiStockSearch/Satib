import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { SmoothToggleSwitch } from './SmoothToggleSwitch';

jest.mock('react-native-reanimated', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: {
      View,
    },
    useSharedValue: (value: number) => ({ value }),
    withTiming: (value: number) => value,
    interpolateColor: (_v: number, _r: number[], colors: string[]) => colors[0],
    useAnimatedStyle: (factory: () => object) => factory(),
  };
});

describe('SmoothToggleSwitch', () => {
  it('renders as switch with checked state', () => {
    const { getByTestId } = render(
      <SmoothToggleSwitch value onValueChange={() => undefined} testID='smooth-toggle' />,
    );

    const toggle = getByTestId('smooth-toggle');
    expect(toggle.props.accessibilityRole).toBe('switch');
    expect(toggle.props.accessibilityState.checked).toBe(true);
  });

  it('calls onValueChange with opposite value on press', () => {
    const onValueChange = jest.fn();
    const { getByTestId } = render(
      <SmoothToggleSwitch value={false} onValueChange={onValueChange} testID='smooth-toggle-press' />,
    );

    fireEvent.press(getByTestId('smooth-toggle-press'));
    expect(onValueChange).toHaveBeenCalledWith(true);
    expect(onValueChange).toHaveBeenCalledTimes(1);
  });

  it('does not call onValueChange when disabled', () => {
    const onValueChange = jest.fn();
    const { getByTestId } = render(
      <SmoothToggleSwitch value={false} onValueChange={onValueChange} disabled testID='smooth-toggle-disabled' />,
    );

    fireEvent.press(getByTestId('smooth-toggle-disabled'));
    expect(onValueChange).not.toHaveBeenCalled();
  });
});

