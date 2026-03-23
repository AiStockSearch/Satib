import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';

import fixtures from './wrapper.modal.fixture';

if (typeof global.clearImmediate !== 'function') {
  global.clearImmediate = (() => {}) as typeof global.clearImmediate;
}

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 44, bottom: 34, left: 0, right: 0 }),
}));

jest.mock('react-native-reanimated', () => {
  const StubView = ({ children }: { children: React.ReactNode }) => children;
  return {
    __esModule: true,
    default: { View: StubView },
    FadeIn: undefined,
    FadeOut: undefined,
    useAnimatedStyle: () => ({}),
    withTiming: (v: number) => v,
    withSpring: (v: number) => v,
    runOnJS: (fn: () => void) => fn,
  };
});

jest.mock('react-native-gesture-handler', () => {
  const R = require('react');
  return {
    Gesture: { Pan: () => ({ onUpdate: () => ({ onEnd: () => ({}) }) }) },
    GestureDetector: ({ children }: { children: React.ReactNode }) => children,
  };
});

describe('ModalWrapper fixtures', () => {
  it('renders centered compact fixture', () => {
    let tree: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(<fixtures.CenteredCompact />);
    });
    expect(tree!.toJSON()).toBeTruthy();
  });

  it('renders centered long fixture', () => {
    let tree: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(<fixtures.CenteredLongScrollable />);
    });
    expect(tree!.toJSON()).toBeTruthy();
  });
});
