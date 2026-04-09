/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { AdvertisementTitleSearchModal } from './AdvertisementTitleSearchModal';

export default {
  Default: () => (
    <AdvertisementTitleSearchModal
      visible
      value="Ташкент"
      onClose={() => {}}
      onApply={() => {}}
      testIDPrefix="fixture-advertisement-title-search-modal"
    />
  ),
};

