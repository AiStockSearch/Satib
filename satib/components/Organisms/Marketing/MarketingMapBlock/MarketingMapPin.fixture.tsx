/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { MarketingMapPin } from './MarketingMapPin';

const PIN_XML =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#3B82F6"/></svg>';

export default {
  MapCenter: () => <MarketingMapPin xml={PIN_XML} layout='mapCenter' />,
  Inline: () => <MarketingMapPin xml={PIN_XML} layout='inline' />,
};
