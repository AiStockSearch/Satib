/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { MARKETING_CONTACTS_ICONS } from '@/components/Organisms/Marketing/MarketingContactsBlock/MarketingContactsBlock.assets';

import { MarketingContactsButton } from './MarketingContactsButton';

export default {
  Telegram: () => (
    <MarketingContactsButton
      label='Написать в Telegram'
      iconXml={MARKETING_CONTACTS_ICONS[0]}
      onPress={() => undefined}
    />
  ),
  Phone: () => (
    <MarketingContactsButton
      label='Позвонить'
      iconXml={MARKETING_CONTACTS_ICONS[1]}
      onPress={() => undefined}
    />
  ),
  Email: () => (
    <MarketingContactsButton
      label='Написать на почту'
      iconXml={MARKETING_CONTACTS_ICONS[2]}
      onPress={() => undefined}
    />
  ),
  Support: () => (
    <MarketingContactsButton
      label='Поддержка 24/7'
      iconXml={MARKETING_CONTACTS_ICONS[3]}
      onPress={() => undefined}
    />
  ),
  Callback: () => (
    <MarketingContactsButton
      label='Заказать звонок'
      iconXml={MARKETING_CONTACTS_ICONS[4]}
      onPress={() => undefined}
    />
  ),
};
