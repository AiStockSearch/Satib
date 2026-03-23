import React from 'react';

export type ModalGuardResult = { ok: true } | { ok: false; reason: string };

export type ModalDraftHandle<TDraft> = {
  open: (initialDraft?: TDraft) => void;
  close: () => void;
  reset: () => void;
  submit: () => boolean;
  getDraft: () => TDraft;
};

type ModalDraftRenderApi<TDraft> = {
  draft: TDraft;
  setDraft: React.Dispatch<React.SetStateAction<TDraft>>;
  close: () => void;
  submit: () => boolean;
  reset: () => void;
};

type ModalDraftGestureHoc = (params: {
  content: React.ReactNode;
  close: () => void;
  visible: boolean;
}) => React.ReactNode;

type ModalDraftWrapperProps<TDraft> = {
  visible: boolean;
  initialDraft: TDraft;
  onClose: () => void;
  onSubmit: (draft: TDraft) => void;
  guard?: (draft: TDraft) => ModalGuardResult;
  gestureHoc?: ModalDraftGestureHoc;
  children: (api: ModalDraftRenderApi<TDraft>) => React.ReactNode;
};

function ModalDraftWrapperInner<TDraft>(
  { visible, initialDraft, onClose, onSubmit, guard, gestureHoc, children }: ModalDraftWrapperProps<TDraft>,
  ref: React.ForwardedRef<ModalDraftHandle<TDraft>>,
) {
  const [draft, setDraft] = React.useState<TDraft>(initialDraft);

  React.useEffect(() => {
    if (!visible) return;
    setDraft(initialDraft);
  }, [initialDraft, visible]);

  const close = React.useCallback(() => {
    onClose();
  }, [onClose]);

  const reset = React.useCallback(() => {
    setDraft(initialDraft);
  }, [initialDraft]);

  const submit = React.useCallback(() => {
    const guardResult = guard?.(draft) ?? { ok: true as const };
    if (!guardResult.ok) {
      return false;
    }
    onSubmit(draft);
    onClose();
    return true;
  }, [draft, guard, onClose, onSubmit]);

  React.useImperativeHandle(
    ref,
    () => ({
      open: (nextInitialDraft?: TDraft) => {
        setDraft(nextInitialDraft ?? initialDraft);
      },
      close,
      reset,
      submit,
      getDraft: () => draft,
    }),
    [close, draft, initialDraft, reset, submit],
  );

  const content = children({ draft, setDraft, close, submit, reset });
  const wrappedContent = gestureHoc ? gestureHoc({ content, close, visible }) : content;

  return <>{wrappedContent}</>;
}

const ModalDraftWrapperBase = React.forwardRef(ModalDraftWrapperInner) as <TDraft>(
  props: ModalDraftWrapperProps<TDraft> & { ref?: React.Ref<ModalDraftHandle<TDraft>> },
) => React.ReactElement;

export { ModalDraftWrapperBase as ModalDraftWrapper };
