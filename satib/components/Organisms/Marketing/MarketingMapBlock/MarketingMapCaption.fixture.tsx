/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { MarketingMapCaption } from './MarketingMapCaption';

export default {
  Short: () => <MarketingMapCaption caption='Офис' testID='marketing-map-caption-cosmos' />,
  Long: () => (
    <MarketingMapCaption
      caption='Длинная подпись к маркеру на карте для проверки переноса строк'
      testID='marketing-map-caption-cosmos-long'
    />
  ),
};
