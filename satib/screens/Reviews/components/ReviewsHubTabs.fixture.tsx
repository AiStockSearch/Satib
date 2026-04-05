/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ReviewsHubTabs } from './ReviewsHubTabs';

export default {
  IncomingActive: () => (
    <ReviewsHubTabs
      active='incoming'
      incomingLabel='Ко мне'
      outgoingLabel='От меня'
      onChange={() => undefined}
    />
  ),
  OutgoingActive: () => (
    <ReviewsHubTabs
      active='outgoing'
      incomingLabel='Ко мне'
      outgoingLabel='От меня'
      onChange={() => undefined}
    />
  ),
};
