/**
 * ModalWrapper — видимость, withCenter, bottomSheet, onClose.
 * Jest + react-test-renderer; моки для Reanimated и safe-area.
 */
import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 44, bottom: 34, left: 0, right: 0 }),
}));

jest.mock('react-native-reanimated', () => {
  const StubView = (_props: unknown) => null;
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
    GestureDetector: ({ children }: { children: R.ReactNode }) => children,
  };
});

const { ModalWrapper } = require('./wrapper.modal');

describe('ModalWrapper', () => {
  it('returns null when visible is false', () => {
    let root: TestRenderer.ReactTestRenderer | undefined;
    act(() => {
      const tree = TestRenderer.create(
        React.createElement(ModalWrapper, {
          visible: false,
          onClose: () => {},
          children: React.createElement(React.Fragment, null, 'Content'),
        })
      );
      root = tree;
    });
    expect(root!.toJSON()).toBeNull();
  });

  it('renders content when visible is true', () => {
    const onClose = jest.fn();
    let tree: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(
        React.createElement(ModalWrapper, {
          visible: true,
          onClose,
          children: React.createElement(React.Fragment, null, 'Content'),
        })
      );
    });
    const root = tree.root;
    expect(root.findByType(ModalWrapper)).toBeTruthy();
  });

  it('uses content-fit mode for centered modal by default', () => {
    let tree: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(
        React.createElement(ModalWrapper, {
          visible: true,
          withCenter: true,
          onClose: () => {},
          children: React.createElement(React.Fragment, null, 'Centered'),
        })
      );
    });

    const scrollViews = tree!.root.findAllByProps({ testID: 'modal-wrapper-scrollview' });
    const nonScrollViews = tree!.root.findAllByProps({ testID: 'modal-wrapper-nonscroll' });
    expect(scrollViews.length).toBe(0);
    expect(nonScrollViews.length).toBe(1);
  });

  it('allows centered modal to opt into scroll mode', () => {
    let tree: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(
        React.createElement(ModalWrapper, {
          visible: true,
          withCenter: true,
          useScrollView: true,
          onClose: () => {},
          children: React.createElement(React.Fragment, null, 'Centered long'),
        })
      );
    });

    const scrollViews = tree!.root.findAllByProps({ testID: 'modal-wrapper-scrollview' });
    expect(scrollViews.length).toBe(1);
  });
});
