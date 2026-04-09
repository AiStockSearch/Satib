import React, { memo } from 'react';

import { ModalState } from '@/components/Molecules/Modal/ModalState';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

export type CenteredLoadingModalProps = {
  visible: boolean;
  title: string;
  testIDPrefix: string;
};

export const CenteredLoadingModal = memo(function CenteredLoadingModal({
  visible,
  title,
  testIDPrefix,
}: CenteredLoadingModalProps) {
  return (
    <ModalWrapper visible={visible} onClose={() => {}} bottomSheet backgroundColor="transparent">
      <ModalState kind="loading" title={title} testIDPrefix={testIDPrefix} />
    </ModalWrapper>
  );
});

