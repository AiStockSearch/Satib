/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { MarketingMapBlock } from './MarketingMapBlock';

export default {
  Default: () => <MarketingMapBlock />,
  WithTestId: () => <MarketingMapBlock testID='cosmos-marketing-map' />,
  WithDemoCoordinates: () => (
    <MarketingMapBlock
      testID='cosmos-marketing-map-live'
      latitude={55.755826}
      longitude={37.6172968}
    />
  ),
};

