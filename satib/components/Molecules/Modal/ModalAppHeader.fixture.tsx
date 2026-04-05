/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ModalAppHeader } from './ModalAppHeader';

export default {
  TitleOnly: () => <ModalAppHeader title='Заголовок' showCloseButton={false} />,
  WithCloseLabel: () => (
    <ModalAppHeader title='Модалка' onClose={() => undefined} testIDPrefix='cosmos-modal-header' />
  ),
  WithSubtitleIconClose: () => (
    <ModalAppHeader
      title='Действия'
      subtitle='Выберите пункт'
      closeButtonVariant='icon'
      onClose={() => undefined}
      testIDPrefix='cosmos-modal-header-icon'
    />
  ),
};
