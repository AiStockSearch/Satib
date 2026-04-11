import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useMemo } from 'react';

import type { ChatDialogCopy } from '../ChatDialog.types';

export function useChatDialogCustomText(): ChatDialogCopy {
  const { i18n } = useLingui();

  return useMemo(
    () => ({
      menuA11yLabel: i18n._(t`Меню`),
      loadMore: i18n._(t`Загрузить ещё`),
      loadMoreLoading: i18n._(t`Загрузка...`),
      dayChipToday: i18n._(t`Сегодня`),
      messagePlaceholder: i18n._(t`Написать сообщение...`),
    }),
    [i18n, i18n.locale]
  );
}

