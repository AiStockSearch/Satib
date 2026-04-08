/* eslint-disable lingui/no-unlocalized-strings */
import React, { useState } from 'react';

import type { CategoryAttrDto } from '@/api/categories/categoriesApi';
import type { ListingWizardCharacteristicValue } from '@/features/listing-wizard';

import { CharacteriscticWizard } from '../components/CharacteriscticWizard';
import type { CharacteriscticWizardCopy } from '../components/CharacteriscticWizard';

const COPY: CharacteriscticWizardCopy = {
  emptyTitle: 'Нет характеристик',
  emptyDescription: 'Для этой категории нет дополнительных полей.',
  errorTitle: 'Не удалось загрузить характеристики',
  retryLabel: 'Повторить',
  yesLabel: 'Да',
  noLabel: 'Нет',
  pickValueTitle: 'Выберите значение',
  pickValueSearchPlaceholder: 'Поиск...',
  applyLabel: 'Применить',
  closeLabel: 'Закрыть',
  inputSubmitLabel: 'Применить',
  inputCancelLabel: 'Отмена',
};

const SCHEMA: CategoryAttrDto[] = [
  {
    code: 'condition',
    type: 'select',
    title: { ru: 'Состояние' },
    is_required: true,
    options: [
      { value: 'new', translations: { ru: 'Новое' } },
      { value: 'used', translations: { ru: 'Б/у' } },
    ],
  },
  {
    code: 'brand',
    type: 'select',
    title: { ru: 'Марка телефона' },
    options: [
      { value: 'apple', translations: { ru: 'Apple' } },
      { value: 'samsung', translations: { ru: 'Samsung' } },
    ],
  },
  {
    code: 'year',
    type: 'integer',
    title: { ru: 'Год' },
  },
  {
    code: 'features',
    type: 'multiselect',
    title: { ru: 'Функции' },
    options: [
      { value: 'nfc', translations: { ru: 'NFC' } },
      { value: 'wireless', translations: { ru: 'Беспроводная зарядка' } },
    ],
  },
  {
    code: 'warranty',
    type: 'bool',
    title: { ru: 'Гарантия' },
  },
];

function StatefulReady() {
  const [chars, setChars] = useState<Record<string, ListingWizardCharacteristicValue>>({
    condition: 'used',
    brand: 'apple',
    year: '2021',
    features: ['nfc'],
    warranty: false,
  });

  return (
    <CharacteriscticWizard
      schema={SCHEMA}
      loading={false}
      errorText={null}
      characteristics={chars}
      onChangeCharacteristic={(key, value) => setChars((prev) => ({ ...prev, [key]: value }))}
      copy={COPY}
    />
  );
}

export default {
  Empty: () => (
    <CharacteriscticWizard
      schema={[]}
      loading={false}
      errorText={null}
      characteristics={{}}
      onChangeCharacteristic={() => undefined}
      copy={COPY}
    />
  ),
  Error: () => (
    <CharacteriscticWizard
      schema={null}
      loading={false}
      errorText='Network error'
      characteristics={{}}
      onChangeCharacteristic={() => undefined}
      onRetry={() => undefined}
      copy={COPY}
    />
  ),
  Ready: () => <StatefulReady />,
};

