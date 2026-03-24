/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { MARKETING_CONTACTS_ICONS } from '@/components/Organisms/Marketing/MarketingContactsBlock/MarketingContactsBlock.assets';

import { MarketingContactsRow } from './MarketingContactsRow';

export default {
  Phone: () => (
    <MarketingContactsRow
      label='Телефон'
      value='+998-71-120-55-00'
      iconXml={MARKETING_CONTACTS_ICONS[0]}
      onPressIcon={() => undefined}
    />
  ),
  Email: () => (
    <MarketingContactsRow
      label='Email'
      value='support@satib.uz'
      iconXml={MARKETING_CONTACTS_ICONS[1]}
      onPressIcon={() => undefined}
    />
  ),
  Address: () => (
    <MarketingContactsRow
      label='Адрес'
      value='Ташкент, ул. Навои, 12'
      iconXml={MARKETING_CONTACTS_ICONS[2]}
      onPressIcon={() => undefined}
    />
  ),
  Schedule: () => (
    <MarketingContactsRow
      label='Время работы'
      value='Пн–Пт 9:00–18:00'
      iconXml={MARKETING_CONTACTS_ICONS[3]}
      onPressIcon={() => undefined}
    />
  ),
  LongValue: () => (
    <MarketingContactsRow
      label='Реквизиты'
      value='ООО «Сатиб», ИНН 1234567890, расчётный счёт 4070…'
      iconXml={MARKETING_CONTACTS_ICONS[4]}
      onPressIcon={() => undefined}
    />
  ),
};
