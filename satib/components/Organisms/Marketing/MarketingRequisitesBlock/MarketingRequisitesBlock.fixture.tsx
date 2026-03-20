/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { MarketingRequisitesBlock } from './MarketingRequisitesBlock';

const baseRows = [
  { label: 'ИНН', value: '9701048328' },
  { label: 'КПП', value: '770101001' },
  { label: 'БИК', value: '044525225' },
];

export default {
  Default: () => <MarketingRequisitesBlock title='Реквизиты ООО "Satib"' rows={baseRows} />,
  EmptyRows: () => <MarketingRequisitesBlock title='Реквизиты ООО "Satib"' rows={[]} />,
  LongText: () => (
    <MarketingRequisitesBlock
      title='Реквизиты ООО "Satib"'
      rows={[
        {
          label: 'Юридический адрес',
          value: '105082, г. Ташкент, Спартаковская площадь, д. 16/15, стр. 6, офис 999',
        },
        {
          label: 'ОКВЭД',
          value: '63.11, 46.43, 46.51, 46.52, 47.41, 47.42, 47.61, 61.10, 61.20, 61.30',
        },
      ]}
    />
  ),
  ManyRows: () => (
    <MarketingRequisitesBlock
      title='Реквизиты ООО "Satib"'
      rows={Array.from({ length: 8 }).map((_, index) => ({
        label: `Поле ${index + 1}`,
        value: `Значение ${index + 1}`,
      }))}
    />
  ),
  DuplicateLabels: () => (
    <MarketingRequisitesBlock
      title='Реквизиты ООО "Satib"'
      rows={[
        { label: 'ИНН', value: '1111111111' },
        { label: 'ИНН', value: '2222222222' },
      ]}
    />
  ),
};
