import React from 'react';
import { Pressable, Text } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';
import { ModalDraftWrapper } from './draft.modal';
import type { ModalDraftHandle } from './draft.modal';

type Draft = { value: number };

function TestHost({
  visible = true,
  onClose = jest.fn(),
  onSubmit = jest.fn(),
  guard,
  draftRef,
}: {
  visible?: boolean;
  onClose?: jest.Mock;
  onSubmit?: jest.Mock;
  guard?: (draft: Draft) => { ok: true } | { ok: false; reason: string };
  draftRef?: React.RefObject<ModalDraftHandle<Draft> | null>;
}) {
  return (
    <ModalDraftWrapper<Draft>
      ref={draftRef}
      visible={visible}
      initialDraft={{ value: 1 }}
      onClose={onClose}
      onSubmit={onSubmit}
      guard={guard}
    >
      {({ draft, setDraft, close, submit }) => (
        <>
          <Text testID='draft-value'>{String(draft.value)}</Text>
          <Pressable testID='set-draft' onPress={() => setDraft({ value: 2 })} />
          <Pressable testID='close' onPress={close} />
          <Pressable testID='submit' onPress={submit} />
        </>
      )}
    </ModalDraftWrapper>
  );
}

describe('ModalDraftWrapper', () => {
  it('close does not submit payload', () => {
    const onClose = jest.fn();
    const onSubmit = jest.fn();
    const { getByTestId } = render(<TestHost onClose={onClose} onSubmit={onSubmit} />);

    fireEvent.press(getByTestId('set-draft'));
    fireEvent.press(getByTestId('close'));

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submit sends payload when guard passes', () => {
    const onClose = jest.fn();
    const onSubmit = jest.fn();
    const { getByTestId } = render(<TestHost onClose={onClose} onSubmit={onSubmit} />);

    fireEvent.press(getByTestId('set-draft'));
    fireEvent.press(getByTestId('submit'));

    expect(onSubmit).toHaveBeenCalledWith({ value: 2 });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('guard fail blocks submit', () => {
    const onClose = jest.fn();
    const onSubmit = jest.fn();
    const { getByTestId } = render(
      <TestHost
        onClose={onClose}
        onSubmit={onSubmit}
        guard={() => ({ ok: false, reason: 'blocked' })}
      />,
    );

    fireEvent.press(getByTestId('submit'));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('exposes imperative handle methods via forwardRef', () => {
    const draftRef = React.createRef<ModalDraftHandle<Draft>>();
    const onClose = jest.fn();
    const onSubmit = jest.fn();
    render(<TestHost draftRef={draftRef} onClose={onClose} onSubmit={onSubmit} />);

    act(() => {
      draftRef.current?.open({ value: 5 });
    });
    expect(draftRef.current?.getDraft()).toEqual({ value: 5 });

    let submitted = false;
    act(() => {
      submitted = draftRef.current?.submit() ?? false;
    });
    expect(submitted).toBe(true);
    expect(onSubmit).toHaveBeenCalledWith({ value: 5 });
  });
});
