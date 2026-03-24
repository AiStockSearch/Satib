/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { MARKETING_CONTACTS_ICONS } from '@/components/Organisms/Marketing/MarketingContactsBlock/MarketingContactsBlock.assets';

import { MarketingContactsRow } from './MarketingContactsRow';

export default {
  Default: () => (
    <MarketingContactsRow
      label='Телефон'
      value='+998-71-120-55-00'
      iconXml={MARKETING_CONTACTS_ICONS[1]}
      onPressIcon={() => undefined}
    />
  ),
};
