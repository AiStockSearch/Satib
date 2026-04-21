/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';

import type { CategoryAttrDto } from '@/api/categories/categoriesApi';
import { initialListingWizardDraft, type ListingWizardDraft } from '@/features/listing-wizard';

import { ListingPreviewWizard } from '../components/ListingPreviewWizard';
import type { ListingPreviewWizardCopy } from '../components/ListingPreviewWizard';

const MOCK_COPY: ListingPreviewWizardCopy = {
  titleLabel: 'Название',
  categoryLabel: 'Категория',
  locationLabel: 'Адрес',
  descriptionLabel: 'Описание',
  priceLabel: 'Цена',
  contactsLabel: 'Контакты',
  contactNameLabel: 'Контактное лицо',
  contactEmailLabel: 'Электронная почта',
  contactPhoneLabel: 'Номер телефона',
  realtyHelpLabel: 'Помощь Satib Realty',
};

const SCHEMA: CategoryAttrDto[] = [
  {
    code: 'brand',
    type: 'select',
    title: { ru: 'Бренд' },
    options: [{ value: 'tecno', translations: { ru: 'Tecno' } }],
  },
  {
    code: 'ram',
    type: 'integer',
    title: { ru: 'ОЗУ' },
    min: 0,
    max: 1024,
  },
  {
    code: 'nfc',
    type: 'bool',
    title: { ru: 'NFC' },
  },
];

const FULL_DRAFT: ListingWizardDraft = {
  ...initialListingWizardDraft,
  title: 'Смартфон Tecno SPARK GO 2024 64 ГБ зелёный',
  categoryPath: [{ id: 'root', title: 'Электроника' }, { id: 'phones', title: 'Телефоны' }, { id: 'smart', title: 'Смартфоны' }] as any,
  location: { latitude: 41.311151, longitude: 69.279737, addressLabel: 'Ташкент, ул. Навои, 1' },
  description: 'Продам отличный смартфон в хорошем состоянии. Подходит для общения и просмотра видео.',
  priceAmount: '278878',
  options: { ...initialListingWizardDraft.options, negotiable: false },
  characteristics: { brand: 'tecno', ram: '4', nfc: true } as any,
  photoIds: ['photo:1', 'photo:2', 'photo:3'] as any,
  videoIds: [] as any,
  mediaById: {
    'photo:1': { id: 'photo:1', kind: 'photo', localUri: 'file://photo-1' },
    'photo:2': { id: 'photo:2', kind: 'photo', localUri: 'file://photo-2' },
    'photo:3': { id: 'photo:3', kind: 'photo', localUri: 'file://photo-3' },
  } as any,
};

const MINIMAL_DRAFT: ListingWizardDraft = {
  ...initialListingWizardDraft,
  title: 'Объявление',
  location: { latitude: null, longitude: null, addressLabel: '' },
  description: '',
  priceAmount: '',
  photoIds: [],
  videoIds: [],
  mediaById: {},
  characteristics: {},
};

function Step7FixtureShell(params: {
  draft: ListingWizardDraft;
  schema: CategoryAttrDto[] | null;
  priceContactsMode: 'price' | 'free' | 'exchange';
}) {
  return (
    <View style={{ flex: 1 }}>
      <ListingPreviewWizard
        draft={params.draft}
        priceContactsMode={params.priceContactsMode}
        schema={params.schema}
        lang="ru"
        yesLabel="Да"
        noLabel="Нет"
        currencyCode="сум"
        negotiableLabel="Договорная"
        exchangeLabel="Обмен"
        freeLabel="Бесплатно"
        priceFromPrefix="Цена от"
        copy={MOCK_COPY}
      />
    </View>
  );
}

export default {
  FullDraft: () => <Step7FixtureShell draft={FULL_DRAFT} schema={SCHEMA} priceContactsMode="price" />,
  MinimalDraft: () => <Step7FixtureShell draft={MINIMAL_DRAFT} schema={null} priceContactsMode="free" />,
};

