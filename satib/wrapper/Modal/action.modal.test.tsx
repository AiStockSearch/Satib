/**
 * useModalVisible — reducer и действия show/hide/setContext.
 * Jest; тестируем через компонент-обёртку.
 */
import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import {
  useModalVisible,
  INITIAL_MODAL_CONTEXT,
  MODAL_SET_VISIBLE_KEY,
  MODAL_SET_UNVISIBLE_KEY,
  MODAL_CONTEXT_KEY,
} from './action.modal';

const VisibleEl = ({ value: _visible }: { value: boolean }) => React.createElement(React.Fragment, null);
const ContextEl = ({ value: _ctx }: { value: string }) => React.createElement(React.Fragment, null);
const Btn = ({ id: _id, onPress: _onPress }: { id: string; onPress: () => void }) =>
  React.createElement(React.Fragment, null);

function TestHost() {
  const { visible, context, show, hide, setContext } = useModalVisible();
  return React.createElement(React.Fragment, null, [
    React.createElement(VisibleEl, { key: 'v', value: visible }),
    React.createElement(ContextEl, { key: 'c', value: JSON.stringify(context) }),
    React.createElement(Btn, { key: 's', id: 'show', onPress: () => show() }),
    React.createElement(Btn, { key: 'sc', id: 'showCtx', onPress: () => show({ id: '1' }) }),
    React.createElement(Btn, { key: 'h', id: 'hide', onPress: hide }),
    React.createElement(Btn, { key: 'set', id: 'setCtx', onPress: () => setContext({ x: 1 }) }),
  ]);
}

describe('useModalVisible', () => {
  it('exports initial state and action keys', () => {
    expect(INITIAL_MODAL_CONTEXT).toEqual({ visible: false, context: null });
    expect(MODAL_SET_VISIBLE_KEY).toBe('SET_VISIBLE');
    expect(MODAL_SET_UNVISIBLE_KEY).toBe('SET_UNVISIBLE');
    expect(MODAL_CONTEXT_KEY).toBe('modalContext');
  });

  it('starts with visible false and context null', () => {
    let tree!: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(React.createElement(TestHost));
    });
    const root = tree.root;
    const visibleEl = root.findByType(VisibleEl);
    expect(visibleEl.props.value).toBe(false);
    const contextEl = root.findByType(ContextEl);
    expect(contextEl.props.value).toBe('null');
  });

  it('show() sets visible to true', () => {
    let tree!: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(React.createElement(TestHost));
    });
    const root = tree.root;
    const showBtn = root.findAllByType(Btn).find((b: TestRenderer.ReactTestInstance) => b.props.id === 'show');
    act(() => showBtn!.props.onPress());
    const visibleEl = root.findByType(VisibleEl);
    expect(visibleEl.props.value).toBe(true);
  });

  it('show(context) sets visible and context', () => {
    let tree!: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(React.createElement(TestHost));
    });
    const root = tree.root;
    const showCtxBtn = root.findAllByType(Btn).find((b: TestRenderer.ReactTestInstance) => b.props.id === 'showCtx');
    act(() => showCtxBtn!.props.onPress());
    const contextEl = root.findByType(ContextEl);
    expect(contextEl.props.value).toContain('id');
    expect(contextEl.props.value).toContain('1');
  });

  it('hide() sets visible to false and context to null', () => {
    let tree!: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(React.createElement(TestHost));
    });
    const root = tree.root;
    const showBtn = root.findAllByType(Btn).find((b: TestRenderer.ReactTestInstance) => b.props.id === 'show');
    const hideBtn = root.findAllByType(Btn).find((b: TestRenderer.ReactTestInstance) => b.props.id === 'hide');
    act(() => showBtn!.props.onPress());
    act(() => hideBtn!.props.onPress());
    const visibleEl = root.findByType(VisibleEl);
    expect(visibleEl.props.value).toBe(false);
    const contextEl = root.findByType(ContextEl);
    expect(contextEl.props.value).toBe('null');
  });

  it('setContext updates only context', () => {
    let tree!: TestRenderer.ReactTestRenderer;
    act(() => {
      tree = TestRenderer.create(React.createElement(TestHost));
    });
    const root = tree.root;
    const setCtxBtn = root.findAllByType(Btn).find((b: TestRenderer.ReactTestInstance) => b.props.id === 'setCtx');
    act(() => setCtxBtn!.props.onPress());
    const contextEl = root.findByType(ContextEl);
    expect(contextEl.props.value).toContain('x');
    expect(contextEl.props.value).toContain('1');
  });
});
