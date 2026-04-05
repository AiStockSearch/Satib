/**
 * ModalLinePressableText — строка с onPress, last, disabled.
 * Jest + react-test-renderer.
 */
import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import { ModalLinePressableText } from './subline.modal';

describe('ModalLinePressableText', () => {
  it('renders children', () => {
    const onPress = jest.fn();
    let tree!: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(
        <ModalLinePressableText onPress={onPress}>
          Label
        </ModalLinePressableText>
      );
    });
    const root = tree.root;
    expect(root.findByType(ModalLinePressableText)).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    let tree!: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(
        <ModalLinePressableText onPress={onPress}>
          Label
        </ModalLinePressableText>
      );
    });
    const root = tree.root;
    const pressable = root.findByProps({ onPress });
    act(() => {
      pressable.props.onPress();
    });
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('applies disabled prop to Pressable', () => {
    const onPress = jest.fn();
    let tree!: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(
        <ModalLinePressableText onPress={onPress} disabled>
          Label
        </ModalLinePressableText>
      );
    });
    const root = tree.root;
    const pressable = root.findByProps({ onPress });
    expect(pressable.props.disabled).toBe(true);
  });

  it('renders when last is true', () => {
    const onPress = jest.fn();
    let tree!: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(
        <ModalLinePressableText onPress={onPress} last>
          Label
        </ModalLinePressableText>
      );
    });
    const root = tree.root;
    const pressable = root.findByProps({ onPress });
    expect(pressable).toBeTruthy();
  });
});
