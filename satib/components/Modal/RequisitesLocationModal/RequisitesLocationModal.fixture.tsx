/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { RequisitesLocationModal } from './RequisitesLocationModal';

export default {
  Default: () => (
    <RequisitesLocationModal
      visible
      onClose={() => {}}
      title="Местоположение"
      searchPlaceholder="Введите город"
      currentValue="Ташкент"
      onSelectValue={() => {}}
      testIDPrefix="fixture-requisites-location"
    />
  ),
};

