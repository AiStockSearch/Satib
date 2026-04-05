/**
 * ModalScrollContext и useModalScroll.
 * Jest + react-test-renderer.
 */
import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import { ModalScrollContext, useModalScroll } from './provider.modal';

const ConsumerView = ({ value: _v }: { value: string }) => null;
function Consumer() {
  const value = useModalScroll();
  return React.createElement(ConsumerView, { value: value ? 'hasValue' : 'null' });
}

describe('ModalScrollContext', () => {
  it('useModalScroll returns null without provider', () => {
    let tree!: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(React.createElement(Consumer));
    });
    const root = tree.root;
    const el = root.findByType(ConsumerView);
    expect(el.props.value).toBe('null');
  });

  it('useModalScroll returns value when provided', () => {
    const scrollToY = jest.fn();
    let tree!: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(
        React.createElement(
          ModalScrollContext.Provider,
          { value: { scrollToY } },
          React.createElement(Consumer)
        )
      );
    });
    const root = tree.root;
    const el = root.findByType(ConsumerView);
    expect(el.props.value).toBe('hasValue');
  });
});
