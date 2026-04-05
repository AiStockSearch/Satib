import React from 'react';
const TestRenderer = require('react-test-renderer');
const { act } = TestRenderer;

import fixtures from './wrapper.modal.fixture';

const g = globalThis as typeof globalThis & {
  clearImmediate?: (handle: unknown) => void;
  setImmediate?: (fn: (...args: unknown[]) => void, ...args: unknown[]) => unknown;
};

if (typeof g.clearImmediate !== 'function') {
  g.clearImmediate = () => {};
}
if (typeof g.setImmediate !== 'function') {
  g.setImmediate = (fn: (...args: unknown[]) => void, ...args: unknown[]) => {
    fn(...args);
    return 0;
  };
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

jest.mock('react-native-gesture-handler', () => ({
  Gesture: { Pan: () => ({ onUpdate: () => ({ onEnd: () => ({}) }) }) },
  GestureDetector: ({ children }: { children: React.ReactNode }) => children,
}));

describe('ModalWrapper fixtures', () => {
  it('renders centered compact fixture', () => {
    let tree: { toJSON: () => unknown };
    act(() => {
      tree = TestRenderer.create(<fixtures.CenteredCompact />);
    });
    expect(tree!.toJSON()).toBeTruthy();
  });

  it('renders centered long fixture', () => {
    let tree: { toJSON: () => unknown };
    act(() => {
      tree = TestRenderer.create(<fixtures.CenteredLongScrollable />);
    });
    expect(tree!.toJSON()).toBeTruthy();
  });
});
