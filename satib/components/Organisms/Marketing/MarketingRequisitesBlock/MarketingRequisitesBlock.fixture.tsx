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
  EmptyCustomCopy: () => (
    <MarketingRequisitesBlock
      title='Реквизиты'
      rows={[]}
      testID='cosmos-requisites-empty-custom'
      emptyStateTitle='Нет данных'
      emptyStateSubtitle='Кастомное пояснение из фикстуры Cosmos.'
    />
  ),
  ExtremeLongValue: () => (
    <MarketingRequisitesBlock
      title='Реквизиты ООО "Satib"'
      rows={[
        {
          label: 'Полное наименование',
          value:
            'Общество с ограниченной ответственностью «Очень длинное коммерческое наименование для нагрузочного теста интерфейса и переносов в ячейке значения без обрезки». '.repeat(
              2
            ),
        },
        {
          label: 'ОКВЭД',
          value:
            '63.11, 46.43, 46.51, 46.52, 47.41, 47.42, 47.61, 61.10, 61.20, 61.30, 61.90, 62.01, 62.02, 62.03, 62.09, 70.22, 71.20, 73.17, 73.20, 74.20 — расширенный перечень для проверки многострочного значения',
        },
      ]}
    />
  ),
};
