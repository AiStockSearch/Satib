import React, { memo } from 'react';

import { ModalState } from '@/components/Molecules/Modal/ModalState';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

export type CenteredErrorModalProps = {
  visible: boolean;
  title: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
  onClose: () => void;
  testIDPrefix: string;
};

export const CenteredErrorModal = memo(function CenteredErrorModal({
  visible,
  title,
  description,
  retryLabel,
  onRetry,
  onClose,
  testIDPrefix,
}: CenteredErrorModalProps) {
  return (
    <ModalWrapper visible={visible} onClose={onClose} bottomSheet backgroundColor="transparent">
      <ModalState
        kind="error"
        title={title}
        description={description}
        retryLabel={retryLabel}
        onRetry={onRetry}
        testIDPrefix={testIDPrefix}
      />
    </ModalWrapper>
  );
});

