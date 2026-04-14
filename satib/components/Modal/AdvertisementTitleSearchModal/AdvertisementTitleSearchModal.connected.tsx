import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { Keyboard } from 'react-native';

import { AdvertisementTitleSearchModalScreen } from './AdvertisementTitleSearchModal.screen';
import type { AdvertisementTitleSearchModalProps } from './AdvertisementTitleSearchModal.types';

export const AdvertisementTitleSearchModalConnected = memo(function AdvertisementTitleSearchModalConnected({
  visible,
  value,
  onClose,
  onApply,
  testIDPrefix = 'advertisement-title-search-modal',
}: AdvertisementTitleSearchModalProps) {
  const { i18n } = useLingui();
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    if (visible) {
      setDraft(value);
      return;
    }

    Keyboard.dismiss();
  }, [value, visible]);

  const handleApply = useCallback(() => {
    Keyboard.dismiss();
    onApply(draft.trim());
    onClose();
  }, [draft, onApply, onClose]);

  const handleClose = useCallback(() => {
    Keyboard.dismiss();
    onClose();
  }, [onClose]);

  const copy = useMemo(
    () => ({
      title: i18n._(t`Поиск по объявлению`),
      close: i18n._(t`Закрыть`),
      label: i18n._(t`Название или город`),
      placeholder: i18n._(t`Например: Ташкент`),
      apply: i18n._(t`Применить`),
      cancel: i18n._(t`Отмена`),
    }),
    [i18n]
  );

  return (
    <AdvertisementTitleSearchModalScreen
      visible={visible}
      draft={draft}
      copy={copy}
      testIDPrefix={testIDPrefix}
      onClose={handleClose}
      onApply={handleApply}
      onDraftChange={setDraft}
    />
  );
});
