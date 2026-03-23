import React from 'react';
const TestRenderer = require('react-test-renderer');
const { act } = TestRenderer;

import fixtures from './wrapper.modal.fixture';

if (typeof global.clearImmediate !== 'function') {
  global.clearImmediate = (() => {}) as typeof global.clearImmediate;
}
if (typeof global.setImmediate !== 'function') {
  global.setImmediate = ((fn: (...args: never[]) => void, ...args: never[]) => {
    fn(...args);
    return 0 as unknown as NodeJS.Immediate;
  }) as typeof global.setImmediate;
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
