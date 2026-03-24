/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { MARKETING_CONTACTS_ICONS } from '@/components/Organisms/Marketing/MarketingContactsBlock/MarketingContactsBlock.assets';

import { MarketingContactsButton } from './MarketingContactsButton';

export default {
  Default: () => (
    <MarketingContactsButton
      label='Написать нам'
      iconXml={MARKETING_CONTACTS_ICONS[0]}
      onPress={() => undefined}
    />
  ),
};
