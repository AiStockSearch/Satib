type ValidateListingDisplayItemRaw = {
  id?: string | null;
  titleText?: string | null;
  images?: unknown;
  addressText?: string | null;
};

type ValidateListingDisplayItemValue = {
  id: string;
  titleText: string;
  images: string[];
  addressText: string;
};

export const LISTING_DISPLAY_ITEM_ISSUE_CODES = {
  ID_MISSING: 'id_missing',
  TITLE_MISSING: 'title_missing',
  ADDRESS_MISSING: 'address_missing',
} as const;

export type ListingDisplayItemIssueCode =
  (typeof LISTING_DISPLAY_ITEM_ISSUE_CODES)[keyof typeof LISTING_DISPLAY_ITEM_ISSUE_CODES];

export const LISTING_DISPLAY_ITEM_DEFAULT_VALUE = {
  ID: 'unknown-id',
  TITLE: 'Без названия',
  ADDRESS: 'Адрес не указан',
} as const;

type ValidateListingDisplayItemResult = {
  ok: boolean;
  value: ValidateListingDisplayItemValue;
  issues: ListingDisplayItemIssueCode[];
};

function normalizeText(value?: string | null): string {
  if (typeof value !== 'string') {
    return '';
  }

  return value.trim().replace(/\s+/g, ' ');
}

function normalizeImages(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter(Boolean);
}

export function validateListingDisplayItem(
  raw?: ValidateListingDisplayItemRaw | null
): ValidateListingDisplayItemResult {
  const source =
    raw && typeof raw === 'object'
      ? raw
      : ({} as ValidateListingDisplayItemRaw);

  const issues: ListingDisplayItemIssueCode[] = [];

  const id = normalizeText(source.id);
  const titleText = normalizeText(source.titleText);
  const images = normalizeImages(source.images);
  const addressText = normalizeText(source.addressText);

  if (!id) {
    issues.push(LISTING_DISPLAY_ITEM_ISSUE_CODES.ID_MISSING);
  }
  if (!titleText) {
    issues.push(LISTING_DISPLAY_ITEM_ISSUE_CODES.TITLE_MISSING);
  }
  if (!addressText) {
    issues.push(LISTING_DISPLAY_ITEM_ISSUE_CODES.ADDRESS_MISSING);
  }

  return {
    ok: issues.length === 0,
    value: {
      id: id || LISTING_DISPLAY_ITEM_DEFAULT_VALUE.ID,
      titleText: titleText || LISTING_DISPLAY_ITEM_DEFAULT_VALUE.TITLE,
      images,
      addressText: addressText || LISTING_DISPLAY_ITEM_DEFAULT_VALUE.ADDRESS,
    },
    issues,
  };
}
