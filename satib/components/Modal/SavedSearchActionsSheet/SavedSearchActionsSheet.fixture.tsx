/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { SavedSearchActionsSheet } from './SavedSearchActionsSheet';

export default {
  Default: () => (
    <SavedSearchActionsSheet
      visible
      title="Сохранённый поиск"
      description="Действия для запроса"
      applyLabel="Применить"
      editLabel="Редактировать"
      onApply={() => {}}
      onEdit={() => {}}
      onClose={() => {}}
      testIDPrefix="fixture-saved-search-actions"
    />
  ),
};

