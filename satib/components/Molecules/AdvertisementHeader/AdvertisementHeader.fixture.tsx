/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { AdvertisementHeader } from './AdvertisementHeader';

export default {
  Default: () => (
    <AdvertisementHeader headerTitle='Объявления' cartCount={3} onPressBack={() => undefined} />
  ),
  EmptyCart: () => (
    <AdvertisementHeader headerTitle='Объявления' cartCount={0} onPressBack={() => undefined} />
  ),
};
