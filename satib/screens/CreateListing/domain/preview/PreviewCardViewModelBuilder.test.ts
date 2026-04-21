import { createInitialListingWizardDraft } from '@/features/listing-wizard/model/listingWizardState';
import { PreviewCardViewModelBuilder } from './PreviewCardViewModelBuilder';

function expectCurrencyTextToRepresent(text: string, amount: string, currencyCode: string) {
  expect(text).toEqual(expect.stringMatching(new RegExp(currencyCode, 'i')));
  // Keep assertion locale-agnostic: grouping/decimal symbols may vary, digits meaning should not.
  const numericOnly = text.replace(/\D/g, '');
  expect(numericOnly.endsWith(`${amount}00`)).toBe(true);
}

describe('PreviewCardViewModelBuilder', () => {
  const fallback = {
    defaultTitle: 'Название объявления',
    defaultPriceText: 'Цена не указана',
    defaultImageUri: 'https://example.test/default-image.png',
    defaultSellerName: 'Вы',
    defaultSellerAvatarUri: undefined,
  };

  it('uses draft price/title/image and contacts seller name', () => {
    const draft = createInitialListingWizardDraft();
    draft.title = 'Монитор LG 24MK400H';
    draft.priceAmount = '278878';
    draft.photoIds = ['p1'];
    draft.mediaById = {
      p1: { id: 'p1', kind: 'photo', localUri: 'file:///tmp/photo-1.jpg' },
    };
    draft.contacts.name = 'Иван';

    const vm = PreviewCardViewModelBuilder.build({
      draft,
      fallback,
      format: {
        currencyCode: 'UZS',
        freeLabel: 'Бесплатно',
        exchangeLabel: 'Обмен',
        negotiableLabel: 'Договорная',
        priceFromPrefix: 'Цена от',
      },
    });

    expect(vm.title).toBe('Монитор LG 24MK400H');
    expectCurrencyTextToRepresent(vm.priceText, '278878', 'UZS');
    expect(vm.imageUri).toBe('file:///tmp/photo-1.jpg');
    expect(vm.sellerName).toBe('Иван');
  });

  it('falls back only missing fields independently', () => {
    const draft = createInitialListingWizardDraft();
    draft.title = '  ';
    draft.priceAmount = '';
    draft.photoIds = [];
    draft.contacts.name = '';

    const vm = PreviewCardViewModelBuilder.build({
      draft,
      fallback,
      format: {
        currencyCode: 'UZS',
        freeLabel: 'Бесплатно',
        exchangeLabel: 'Обмен',
        negotiableLabel: 'Договорная',
        priceFromPrefix: 'Цена от',
      },
    });

    expect(vm.title).toBe('Название объявления');
    expect(vm.priceText).toBe('Бесплатно');
    expect(vm.imageUri).toBe('https://example.test/default-image.png');
    expect(vm.sellerName).toBe('Вы');
  });

  it('keeps populated fields when only one field is missing', () => {
    const draft = createInitialListingWizardDraft();
    draft.title = 'Playstation 5';
    draft.priceAmount = '';
    draft.photoIds = ['p1'];
    draft.mediaById = {
      p1: { id: 'p1', kind: 'photo', localUri: 'file:///tmp/photo-5.jpg' },
    };
    draft.contacts.name = '  Алиса  ';

    const vm = PreviewCardViewModelBuilder.build({
      draft,
      fallback,
      format: {
        currencyCode: 'UZS',
        freeLabel: 'Бесплатно',
        exchangeLabel: 'Обмен',
        negotiableLabel: 'Договорная',
        priceFromPrefix: 'Цена от',
      },
    });

    expect(vm.title).toBe('Playstation 5');
    expect(vm.priceText).toBe('Бесплатно');
    expect(vm.imageUri).toBe('file:///tmp/photo-5.jpg');
    expect(vm.sellerName).toBe('Алиса');
  });

  it('keeps valid title while only price falls back when price is invalid', () => {
    const draft = createInitialListingWizardDraft();
    draft.title = 'iPhone 14 Pro';
    draft.priceAmount = '12x34';
    draft.photoIds = ['p1'];
    draft.mediaById = {
      p1: { id: 'p1', kind: 'photo', localUri: 'file:///tmp/photo-iphone.jpg' },
    };
    draft.contacts.name = 'Никита';

    const vm = PreviewCardViewModelBuilder.build({
      draft,
      fallback,
      format: {
        currencyCode: 'UZS',
        freeLabel: 'Бесплатно',
        exchangeLabel: 'Обмен',
        negotiableLabel: 'Договорная',
        priceFromPrefix: 'Цена от',
      },
    });

    expect(vm.title).toBe('iPhone 14 Pro');
    expect(vm.priceText).toBe('Бесплатно');
    expect(vm.imageUri).toBe('file:///tmp/photo-iphone.jpg');
    expect(vm.sellerName).toBe('Никита');
  });

  it('uses default seller name when contact name is whitespace', () => {
    const draft = createInitialListingWizardDraft();
    draft.title = 'Велосипед Trek';
    draft.priceAmount = '450000';
    draft.contacts.name = '   ';

    const vm = PreviewCardViewModelBuilder.build({
      draft,
      fallback,
      format: {
        currencyCode: 'UZS',
        freeLabel: 'Бесплатно',
        exchangeLabel: 'Обмен',
        negotiableLabel: 'Договорная',
        priceFromPrefix: 'Цена от',
      },
    });

    expect(vm.title).toBe('Велосипед Trek');
    expectCurrencyTextToRepresent(vm.priceText, '450000', 'UZS');
    expect(vm.sellerName).toBe('Вы');
  });

  it('uses profileSellerName when draft contact name is empty', () => {
    const draft = createInitialListingWizardDraft();
    draft.contacts.name = '   ';

    const vm = PreviewCardViewModelBuilder.build({
      draft,
      fallback: {
        defaultTitle: 'Название объявления',
        defaultPriceText: 'Цена не указана',
        defaultImageUri: 'https://example.test/default-image.png',
        defaultSellerName: 'Вы',
        profileSellerName: 'Профиль Пользователь',
      },
      format: {
        currencyCode: 'UZS',
        freeLabel: 'Бесплатно',
        exchangeLabel: 'Обмен',
        negotiableLabel: 'Договорная',
        priceFromPrefix: 'Цена от',
      },
    });

    expect(vm.sellerName).toBe('Профиль Пользователь');
  });

  it('falls back to default seller when both draft and profile names are empty', () => {
    const draft = createInitialListingWizardDraft();
    draft.contacts.name = '  ';

    const vm = PreviewCardViewModelBuilder.build({
      draft,
      fallback: {
        defaultTitle: 'Название объявления',
        defaultPriceText: 'Цена не указана',
        defaultImageUri: 'https://example.test/default-image.png',
        defaultSellerName: 'Вы',
        profileSellerName: '   ',
      },
      format: {
        currencyCode: 'UZS',
        freeLabel: 'Бесплатно',
        exchangeLabel: 'Обмен',
        negotiableLabel: 'Договорная',
        priceFromPrefix: 'Цена от',
      },
    });

    expect(vm.sellerName).toBe('Вы');
  });

  it('uses exchange label when exchange mode is enabled', () => {
    const draft = createInitialListingWizardDraft();
    draft.options.exchangePossible = true;
    draft.priceAmount = '';

    const vm = PreviewCardViewModelBuilder.build({
      draft,
      fallback,
      format: {
        currencyCode: 'UZS',
        freeLabel: 'Бесплатно',
        exchangeLabel: 'Обмен',
        negotiableLabel: 'Договорная',
        priceFromPrefix: 'Цена от',
      },
    });

    expect(vm.priceText).toBe('Обмен');
  });

  it('uses negotiable label when negotiable mode is enabled', () => {
    const draft = createInitialListingWizardDraft();
    draft.options.negotiable = true;
    draft.priceAmount = '';

    const vm = PreviewCardViewModelBuilder.build({
      draft,
      fallback,
      format: {
        currencyCode: 'UZS',
        freeLabel: 'Бесплатно',
        exchangeLabel: 'Обмен',
        negotiableLabel: 'Договорная',
        priceFromPrefix: 'Цена от',
      },
    });

    expect(vm.priceText).toBe('Договорная');
  });

  it('uses negotiable label on price tab when amount is empty', () => {
    const draft = createInitialListingWizardDraft();
    draft.priceAmount = '';
    draft.options.negotiable = false;
    draft.options.exchangePossible = false;

    const vm = PreviewCardViewModelBuilder.build({
      draft,
      priceContactsMode: 'price',
      fallback,
      format: {
        currencyCode: 'UZS',
        freeLabel: 'Бесплатно',
        exchangeLabel: 'Обмен',
        negotiableLabel: 'Договорная',
        priceFromPrefix: 'Цена от',
      },
    });

    expect(vm.priceText).toBe('Договорная');
  });
});
