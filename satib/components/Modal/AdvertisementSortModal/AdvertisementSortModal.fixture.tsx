/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { AdvertisementSortModal } from './AdvertisementSortModal';

export default {
  Default: () => (
    <AdvertisementSortModal
      visible
      options={[
        { id: 'new', label: 'Новые' },
        { id: 'old', label: 'Старые' },
      ]}
      selectedId="new"
      onSelect={() => {}}
      onClose={() => {}}
      testIDPrefix="fixture-advertisement-sort-modal"
    />
  ),
};

