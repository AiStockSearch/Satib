/**
 * Типы и начальные значения **черновика объявления** и индекса шага мастера (7 экранов).
 * Не импортируйте этот файл снаружи фичи — используйте реэкспорт из `@/features/listing-wizard`.
 */

/** Индексы шагов горизонтального пейджера (0…6). */
export const LISTING_WIZARD_STEP_COUNT = 8 as const;

export type ListingWizardStepIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

/** Сегмент выбранного пути категории (id + отображаемый title). */
export type ListingWizardCategorySegment = {
  id: string;
  title: string;
};

export type ListingWizardLocation = {
  latitude: number | null;
  longitude: number | null;
  /** Подпись адреса для UI (поиск / геокодинг — позже). */
  addressLabel: string;
  /** Город (для `createAdDto.location.city_name`). */
  cityName?: string;
  /** Регион/область человекочитаемая (не enum). */
  regionName?: string;
  /** Район города. */
  districtName?: string;
  /** Почтовый индекс. */
  postalCode?: string;
  /** Улица. */
  street?: string;
  /** Дом, корпус, строение. */
  houseNumber?: string;
  /** Квартира / офис. */
  apartment?: string;
};

/** Значения полей ручного ввода адреса в модалке (все строки, как в форме). */
export type ListingWizardManualAddressForm = {
  regionName: string;
  cityName: string;
  districtName: string;
  postalCode: string;
  street: string;
  houseNumber: string;
  apartment: string;
};

export type ListingWizardPriceOptions = {
  exchangePossible: boolean;
  deliveryAvailable: boolean;
  negotiable: boolean;
};
export type ListingWizardPriceCurrency = 'UZS' | 'KZT' | 'TJS' | 'USD';
export type ListingWizardMarket = 'uz' | 'kz' | 'tj';

export type ListingWizardContactType = 'private' | 'business';

export type ListingWizardContactsDraft = {
  type: ListingWizardContactType;
  name: string;
  email: string;
  /** Помощь Satib Realty (услуга менеджера). */
  realtyHelpEnabled: boolean;
  phone: {
    countryId: 'uz' | 'ru' | 'kz';
    /** Digits-only national number (without dial code). */
    nationalDigits: string;
  };
};

export type ListingWizardCharacteristicValue = string | string[] | boolean;

export type ListingWizardMediaKind = 'photo' | 'video';

export type LocalMediaItemId = string;

export type ListingWizardMediaMeta = {
  kind: ListingWizardMediaKind;
  uri: string;
  /** iOS Photos / Android gallery asset id (from expo-image-picker), if available. */
  assetId?: string;
  width?: number;
  height?: number;
  sizeBytes?: number;
  mimeType?: string;
  durationMs?: number;
};

/** Черновик объявления по всем 7 шагам. */
export type ListingWizardDraft = {
  title: string;
  /** Полный путь от корня дерева до листа (шаг 0). */
  categoryPath: ListingWizardCategorySegment[];
  categoryId: string | null;
  subcategoryId: string | null;
  /**
   * Цепочка id из ответа «Мои объявления» для восстановления пути (редактирование).
   * Сбрасывается при выборе категории вручную.
   */
  categoryIdTrail: string[] | null;
  /** Строка `category` / хлебные крошки для сопоставления с деревом, если id неполные. */
  categoryBreadcrumbLabel: string | null;
  location: ListingWizardLocation;
  /** Динамические поля категории (бренд, модель, …). */
  characteristics: Record<string, ListingWizardCharacteristicValue>;
  /** Порядок фото (обложка = первый id). */
  photoIds: LocalMediaItemId[];
  /** Порядок видео. */
  videoIds: LocalMediaItemId[];
  /** Нормализованная коллекция всех медиа по id. */
  mediaById: Record<
    LocalMediaItemId,
    {
      id: LocalMediaItemId;
      kind: ListingWizardMediaKind;
      localUri: string;
      meta?: ListingWizardMediaMeta;
    }
  >;
  description: string;
  /** Строка поля ввода; парсинг числа — на шаге публикации. */
  priceAmount: string;
  priceCurrency: ListingWizardPriceCurrency;
  options: ListingWizardPriceOptions;
  contacts: ListingWizardContactsDraft;
  contactPhone: string;
};

export type ListingWizardState = {
  stepIndex: ListingWizardStepIndex;
  draft: ListingWizardDraft;
};

export function defaultListingWizardCurrencyForMarket(
  market?: ListingWizardMarket | string | null,
): ListingWizardPriceCurrency {
  if (market === 'kz') return 'KZT';
  if (market === 'tj') return 'TJS';
  return 'UZS';
}

export function createInitialListingWizardDraft(
  market?: ListingWizardMarket | string | null,
): ListingWizardDraft {
  return {
    title: '',
    categoryPath: [],
    categoryId: null,
    subcategoryId: null,
    categoryIdTrail: null,
    categoryBreadcrumbLabel: null,
    location: {
      latitude: null,
      longitude: null,
      addressLabel: '',
      cityName: undefined,
      regionName: undefined,
    },
    characteristics: {},
    photoIds: [],
    videoIds: [],
    mediaById: {},
    description: '',
    priceAmount: '',
    priceCurrency: defaultListingWizardCurrencyForMarket(market),
    options: {
      exchangePossible: false,
      deliveryAvailable: false,
      negotiable: false,
    },
    contacts: {
      type: 'private',
      name: '',
      email: '',
      realtyHelpEnabled: false,
      phone: {
        countryId: 'uz',
        nationalDigits: '',
      },
    },
    contactPhone: '',
  };
}

export function createInitialListingWizardState(
  market?: ListingWizardMarket | string | null,
): ListingWizardState {
  return {
    stepIndex: 0,
    draft: createInitialListingWizardDraft(market),
  };
}

export const initialListingWizardDraft: ListingWizardDraft = createInitialListingWizardDraft();

export const initialListingWizardState: ListingWizardState = createInitialListingWizardState();

export function clampStepIndex(n: number): ListingWizardStepIndex {
  const max = LISTING_WIZARD_STEP_COUNT - 1;
  if (n < 0) return 0;
  if (n > max) return max as ListingWizardStepIndex;
  return n as ListingWizardStepIndex;
}

export function hasListingWizardDraftProgress(draft: ListingWizardDraft): boolean {
  if (String(draft.title ?? '').trim().length > 0) return true;
  if (draft.categoryPath.length > 0) return true;
  if (draft.categoryId != null || draft.subcategoryId != null) return true;
  if (draft.location.latitude != null || draft.location.longitude != null) return true;
  if (String(draft.location.addressLabel ?? '').trim().length > 0) return true;
  if (Object.keys(draft.characteristics).length > 0) return true;
  if (draft.photoIds.length > 0 || draft.videoIds.length > 0) return true;
  if (Object.keys(draft.mediaById).length > 0) return true;
  if (String(draft.description ?? '').trim().length > 0) return true;
  if (String(draft.priceAmount ?? '').trim().length > 0) return true;
  if (draft.options.exchangePossible || draft.options.deliveryAvailable || draft.options.negotiable) return true;
  if (String(draft.contacts.name ?? '').trim().length > 0) return true;
  if (String(draft.contacts.email ?? '').trim().length > 0) return true;
  if (String(draft.contacts.phone.nationalDigits ?? '').trim().length > 0) return true;
  if (String(draft.contactPhone ?? '').trim().length > 0) return true;
  return false;
}
