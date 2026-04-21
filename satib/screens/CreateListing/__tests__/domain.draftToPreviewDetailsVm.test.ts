import type { CategoryAttrDto } from '@/api/categories/categoriesApi';
import { initialListingWizardDraft, type ListingWizardDraft } from '@/features/listing-wizard';

import { draftToPreviewDetailsVm } from '../domain/draftToPreviewDetailsVm';

describe('draftToPreviewDetailsVm', () => {
  it('handles schema=null and unknown characteristic keys', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: 'T',
      characteristics: { unknown: 'x' },
    };

    const vm = draftToPreviewDetailsVm({
      draft,
      schema: null,
      lang: 'ru',
      yesLabel: 'Да',
      noLabel: 'Нет',
      currencyCode: 'сум',
      negotiableLabel: 'Договорная',
      exchangeLabel: 'Обмен',
      freeLabel: 'Бесплатно',
      priceFromPrefix: 'Цена от',
    });

    expect(vm.characteristics).toEqual([]);
  });

  it('maps select/multiselect/bool to human-readable values', () => {
    const schema: CategoryAttrDto[] = [
      {
        code: 'brand',
        type: 'select',
        title: { ru: 'Бренд' },
        options: [{ value: 'tecno', translations: { ru: 'Tecno' } }],
      },
      {
        code: 'features',
        type: 'multiselect',
        title: { ru: 'Фичи' },
        options: [
          { value: 'nfc', translations: { ru: 'NFC' } },
          { value: 'bt', translations: { ru: 'Bluetooth' } },
        ],
      },
      {
        code: 'neg',
        type: 'bool',
        title: { ru: 'Торг' },
      },
    ];

    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      characteristics: {
        brand: 'tecno',
        features: ['nfc', 'bt'],
        neg: true,
      },
    };

    const vm = draftToPreviewDetailsVm({
      draft,
      schema,
      lang: 'ru',
      yesLabel: 'Да',
      noLabel: 'Нет',
      currencyCode: 'сум',
      negotiableLabel: 'Договорная',
      exchangeLabel: 'Обмен',
      freeLabel: 'Бесплатно',
      priceFromPrefix: 'Цена от',
    });

    expect(vm.characteristics).toEqual([
      { id: 'brand', label: 'Бренд', value: 'Tecno' },
      { id: 'features', label: 'Фичи', value: 'NFC, Bluetooth' },
      { id: 'neg', label: 'Торг', value: 'Да' },
    ]);
  });

  it('builds images from local media uris and preserves order (photos then videos)', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      photoIds: ['photo:1', 'photo:2'],
      videoIds: ['video:1'],
      mediaById: {
        'photo:1': { id: 'photo:1', kind: 'photo', localUri: 'file://p1' },
        'photo:2': { id: 'photo:2', kind: 'photo', localUri: 'file://p2' },
        'video:1': { id: 'video:1', kind: 'video', localUri: 'file://v1' },
      },
    };

    const vm = draftToPreviewDetailsVm({
      draft,
      schema: [],
      lang: 'ru',
      yesLabel: 'Да',
      noLabel: 'Нет',
      currencyCode: 'сум',
      negotiableLabel: 'Договорная',
      exchangeLabel: 'Обмен',
      freeLabel: 'Бесплатно',
      priceFromPrefix: 'Цена от',
    });

    expect(vm.images.map((x) => x.id)).toEqual(['photo:1', 'photo:2', 'video:1']);
  });

  it('uses negotiableLabel when negotiable option enabled', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      options: { ...initialListingWizardDraft.options, negotiable: true },
      priceAmount: '1000',
    };

    const vm = draftToPreviewDetailsVm({
      draft,
      schema: [],
      lang: 'ru',
      yesLabel: 'Да',
      noLabel: 'Нет',
      currencyCode: 'сум',
      negotiableLabel: 'Договорная',
      exchangeLabel: 'Обмен',
      freeLabel: 'Бесплатно',
      priceFromPrefix: 'Цена от',
    });

    expect(vm.priceText).toBe('Договорная');
  });

  it('uses exchange label when exchange option enabled', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      options: { ...initialListingWizardDraft.options, exchangePossible: true },
      priceAmount: '',
    };

    const vm = draftToPreviewDetailsVm({
      draft,
      schema: [],
      lang: 'ru',
      yesLabel: 'Да',
      noLabel: 'Нет',
      currencyCode: 'сум',
      negotiableLabel: 'Договорная',
      exchangeLabel: 'Обмен',
      freeLabel: 'Бесплатно',
      priceFromPrefix: 'Цена от',
    });

    expect(vm.priceText).toBe('Обмен');
  });

  it('uses free label when price amount is empty and no flags are enabled', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      options: { ...initialListingWizardDraft.options, exchangePossible: false, negotiable: false },
      priceAmount: '',
    };

    const vm = draftToPreviewDetailsVm({
      draft,
      schema: [],
      lang: 'ru',
      yesLabel: 'Да',
      noLabel: 'Нет',
      currencyCode: 'сум',
      negotiableLabel: 'Договорная',
      exchangeLabel: 'Обмен',
      freeLabel: 'Бесплатно',
      priceFromPrefix: 'Цена от',
    });

    expect(vm.priceText).toBe('Бесплатно');
  });

  it('prefixes formatted amount when price is positive', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      options: { ...initialListingWizardDraft.options, exchangePossible: false, negotiable: false },
      priceAmount: '150000',
    };

    const vm = draftToPreviewDetailsVm({
      draft,
      schema: [],
      lang: 'ru',
      yesLabel: 'Да',
      noLabel: 'Нет',
      currencyCode: 'сум',
      negotiableLabel: 'Договорная',
      exchangeLabel: 'Обмен',
      freeLabel: 'Бесплатно',
      priceFromPrefix: 'Цена от',
      priceContactsMode: 'price',
    });

    expect(vm.priceText.startsWith('Цена от ')).toBe(true);
    expect(vm.priceText).toMatch(/150/);
  });

  it('shows negotiable label on price tab when amount is empty or zero', () => {
    const emptyAmount: ListingWizardDraft = {
      ...initialListingWizardDraft,
      options: { ...initialListingWizardDraft.options, exchangePossible: false, negotiable: false },
      priceAmount: '',
    };

    expect(
      draftToPreviewDetailsVm({
        draft: emptyAmount,
        schema: [],
        lang: 'ru',
        yesLabel: 'Да',
        noLabel: 'Нет',
        currencyCode: 'сум',
        negotiableLabel: 'Договорная',
        exchangeLabel: 'Обмен',
        freeLabel: 'Бесплатно',
        priceFromPrefix: 'Цена от',
        priceContactsMode: 'price',
      }).priceText,
    ).toBe('Договорная');

    const zeroAmount: ListingWizardDraft = {
      ...emptyAmount,
      priceAmount: '0',
    };

    expect(
      draftToPreviewDetailsVm({
        draft: zeroAmount,
        schema: [],
        lang: 'ru',
        yesLabel: 'Да',
        noLabel: 'Нет',
        currencyCode: 'сум',
        negotiableLabel: 'Договорная',
        exchangeLabel: 'Обмен',
        freeLabel: 'Бесплатно',
        priceFromPrefix: 'Цена от',
        priceContactsMode: 'price',
      }).priceText,
    ).toBe('Договорная');
  });
});

