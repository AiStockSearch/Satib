/** Индексы шагов горизонтального пейджера (0…6). */
export const LISTING_WIZARD_STEP_COUNT = 7 as const;

export type ListingWizardStepIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type ListingWizardLocation = {
  latitude: number | null;
  longitude: number | null;
  /** Подпись адреса для UI (поиск / геокодинг — позже). */
  addressLabel: string;
};

export type ListingWizardPriceOptions = {
  exchangePossible: boolean;
  deliveryAvailable: boolean;
  negotiable: boolean;
};

/** Черновик объявления по всем 7 шагам. */
export type ListingWizardDraft = {
  title: string;
  categoryId: string | null;
  subcategoryId: string | null;
  location: ListingWizardLocation;
  /** Динамические поля категории (бренд, модель, …). */
  characteristics: Record<string, string>;
  /** Локальные URI превью (expo-image-picker и т.п.). */
  photoUris: string[];
  description: string;
  /** Строка поля ввода; парсинг числа — на шаге публикации. */
  priceAmount: string;
  options: ListingWizardPriceOptions;
  contactPhone: string;
};

export type ListingWizardState = {
  stepIndex: ListingWizardStepIndex;
  draft: ListingWizardDraft;
};

export const initialListingWizardDraft: ListingWizardDraft = {
  title: '',
  categoryId: null,
  subcategoryId: null,
  location: {
    latitude: null,
    longitude: null,
    addressLabel: '',
  },
  characteristics: {},
  photoUris: [],
  description: '',
  priceAmount: '',
  options: {
    exchangePossible: false,
    deliveryAvailable: false,
    negotiable: false,
  },
  contactPhone: '',
};

export const initialListingWizardState: ListingWizardState = {
  stepIndex: 0,
  draft: initialListingWizardDraft,
};

export function clampStepIndex(n: number): ListingWizardStepIndex {
  const max = LISTING_WIZARD_STEP_COUNT - 1;
  if (n < 0) return 0;
  if (n > max) return max as ListingWizardStepIndex;
  return n as ListingWizardStepIndex;
}
