/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ListingModerationActionsRow } from './ListingModerationActionsRow';

export default {
  Default: () => (
    <ListingModerationActionsRow
      editLabel='Редактировать'
      editTestID='cosmos-listing-edit'
      deleteTestID='cosmos-listing-delete'
      onPressEdit={() => undefined}
      onPressDelete={() => undefined}
    />
  ),
};
