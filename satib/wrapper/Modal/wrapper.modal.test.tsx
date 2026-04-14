/**
 * ModalWrapper — видимость, withCenter, bottomSheet, onClose.
 * Jest + react-test-renderer; моки для Reanimated и safe-area.
 */
import React from 'react';
const TestRenderer = require('react-test-renderer');
const { act } = TestRenderer;

jest.mock('react-native/Libraries/Components/StatusBar/StatusBar', () => {
  const React = require('react');
  return {
    __esModule: true,
    default: () => React.createElement(React.Fragment, null),
  };
});

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 44, bottom: 34, left: 0, right: 0 }),
}));

jest.mock('react-native-reanimated', () => {
  const R = require('react');
  const { View } = require('react-native');
  const StubView = ({ children, testID }: { children?: React.ReactNode; testID?: string }) =>
    R.createElement(View, { testID }, children);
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
  return {
    Gesture: { Pan: () => ({ onUpdate: () => ({ onEnd: () => ({}) }) }) },
    GestureDetector: ({ children }: { children: React.ReactNode }) => children,
  };
});

const { ModalWrapper } = require('./wrapper.modal');

describe('ModalWrapper', () => {
  it('returns null when visible is false', () => {
    let root: { toJSON: () => unknown } | undefined;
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
    let tree!: { toJSON: () => unknown };
    act(() => {
      tree = TestRenderer.create(
        React.createElement(ModalWrapper, {
          visible: true,
          bottomSheet: false,
          onClose,
          children: React.createElement(React.Fragment, null, 'Content'),
        })
      );
    });
    expect(JSON.stringify(tree.toJSON())).toContain('Content');
  });

  it('calls onClose when backdrop is pressed', () => {
    const onClose = jest.fn();
    let tree!: {
      root: {
        findByProps: (props: Record<string, string>) => { props: { onPress?: () => void } };
      };
    };

    act(() => {
      tree = TestRenderer.create(
        React.createElement(ModalWrapper, {
          visible: true,
          onClose,
          children: React.createElement(React.Fragment, null, 'Content'),
        })
      );
    });

    const backdrop = tree.root.findByProps({ testID: 'modal-wrapper-backdrop' });
    act(() => {
      backdrop.props.onPress?.();
    });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('uses content-fit mode for centered modal by default', () => {
    let tree!: { root: { findAllByProps: (props: Record<string, string>) => unknown[] } };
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

    const scrollViews = tree.root.findAllByProps({ testID: 'modal-wrapper-scrollview' });
    const nonScrollViews = tree.root.findAllByProps({ testID: 'modal-wrapper-nonscroll' });
    expect(scrollViews.length).toBe(0);
    expect(nonScrollViews.length).toBeGreaterThan(0);
  });

  it('allows centered modal to opt into scroll mode', () => {
    let tree!: { root: { findAllByProps: (props: Record<string, string>) => unknown[] } };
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

    const scrollViews = tree.root.findAllByProps({ testID: 'modal-wrapper-scrollview' });
    expect(scrollViews.length).toBeGreaterThan(0);
  });

  it('calls onShow once per open (false → true)', () => {
    const onShow = jest.fn();
    let renderer!: { update: (el: React.ReactElement) => void };
    act(() => {
      renderer = TestRenderer.create(
        React.createElement(ModalWrapper, {
          visible: false,
          onClose: () => {},
          onShow,
          children: React.createElement(React.Fragment, null, 'X'),
        })
      );
    });
    expect(onShow).not.toHaveBeenCalled();

    act(() => {
      renderer.update(
        React.createElement(ModalWrapper, {
          visible: true,
          onClose: () => {},
          onShow,
          children: React.createElement(React.Fragment, null, 'X'),
        })
      );
    });
    expect(onShow).toHaveBeenCalledTimes(1);

    act(() => {
      renderer.update(
        React.createElement(ModalWrapper, {
          visible: false,
          onClose: () => {},
          onShow,
          children: React.createElement(React.Fragment, null, 'X'),
        })
      );
    });
    expect(onShow).toHaveBeenCalledTimes(1);

    act(() => {
      renderer.update(
        React.createElement(ModalWrapper, {
          visible: true,
          onClose: () => {},
          onShow,
          children: React.createElement(React.Fragment, null, 'X'),
        })
      );
    });
    expect(onShow).toHaveBeenCalledTimes(2);
  });

  it('does not call onShow when only callback identity changes while visible stays true', () => {
    const onShowA = jest.fn();
    const onShowB = jest.fn();
    let renderer!: { update: (el: React.ReactElement) => void };
    act(() => {
      renderer = TestRenderer.create(
        React.createElement(ModalWrapper, {
          visible: true,
          onClose: () => {},
          onShow: onShowA,
          children: React.createElement(React.Fragment, null, 'X'),
        })
      );
    });
    expect(onShowA).toHaveBeenCalledTimes(1);

    act(() => {
      renderer.update(
        React.createElement(ModalWrapper, {
          visible: true,
          onClose: () => {},
          onShow: onShowB,
          children: React.createElement(React.Fragment, null, 'X'),
        })
      );
    });
    expect(onShowA).toHaveBeenCalledTimes(1);
    expect(onShowB).not.toHaveBeenCalled();
  });
});
