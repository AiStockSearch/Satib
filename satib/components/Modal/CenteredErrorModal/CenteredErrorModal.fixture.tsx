/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { CenteredErrorModal } from './CenteredErrorModal';

export default {
  Default: () => (
    <CenteredErrorModal
      visible
      title="Ошибка"
      description="Не удалось сохранить"
      retryLabel="Повторить"
      onRetry={() => {}}
      onClose={() => {}}
      testIDPrefix="fixture-centered-error"
    />
  ),
  WithoutDescription: () => (
    <CenteredErrorModal
      visible
      title="Ошибка"
      onClose={() => {}}
      testIDPrefix="fixture-centered-error-no-desc"
    />
  ),
  WithoutRetry: () => (
    <CenteredErrorModal
      visible
      title="Ошибка"
      description="Не удалось сохранить"
      onClose={() => {}}
      testIDPrefix="fixture-centered-error-no-retry"
    />
  ),
};

