/**
 * ModalChromeProvider / useModalChrome / useOptionalModalChrome.
 */
import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';

import { ModalChromeProvider, useModalChrome, useOptionalModalChrome } from './provider.modalChrome';

const insets = { top: 44, bottom: 34, left: 0, right: 0 };

function OptionalConsumer() {
  const v = useOptionalModalChrome();
  return React.createElement('View', { testID: 'opt', variant: v?.variant ?? 'none' });
}

function RequiredConsumer() {
  const v = useModalChrome();
  return React.createElement('View', { testID: 'req', variant: v.variant });
}

describe('ModalChromeProvider', () => {
  it('useOptionalModalChrome returns null without provider', () => {
    let tree!: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(React.createElement(OptionalConsumer));
    });
    expect(tree.root.findByProps({ testID: 'opt' }).props.variant).toBe('none');
  });

  it('useModalChrome throws without provider', () => {
    expect(() => {
      act(() => {
        TestRenderer.create(React.createElement(RequiredConsumer));
      });
    }).toThrow(/ModalChromeProvider/);
  });

  it('provides variant inside ModalChromeProvider', () => {
    let tree!: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(
        React.createElement(
          ModalChromeProvider,
          { variant: 'bottomSheet', insets },
          React.createElement(RequiredConsumer),
        ),
      );
    });
    expect(tree.root.findByProps({ testID: 'req' }).props.variant).toBe('bottomSheet');
  });
});
