/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ListingActiveActionsRow } from './ListingActiveActionsRow';

export default {
  Default: () => (
    <ListingActiveActionsRow
      advertiseLabel='Рекламировать'
      advertiseTestID='cosmos-listing-advertise'
      moreTestID='cosmos-listing-more'
      onPressAdvertise={() => undefined}
      onPressMore={() => undefined}
    />
  ),
};
