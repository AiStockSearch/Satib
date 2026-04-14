import {
  LISTING_DISPLAY_ITEM_DEFAULT_VALUE,
  LISTING_DISPLAY_ITEM_ISSUE_CODES,
  validateListingDisplayItem,
} from '@/domain/listingDisplay';

describe('validateListingDisplayItem', () => {
  it('returns ok with normalized value for valid payload', () => {
    const output = validateListingDisplayItem({
      id: ' 1 ',
      titleText: '  Title  ',
      images: ['https://x/y.png', '  https://x/z.png  '],
      addressText: ' Ташкент ',
    });

    expect(output.ok).toBe(true);
    expect(output.issues).toEqual([]);
    expect(output.value).toEqual({
      id: '1',
      titleText: 'Title',
      images: ['https://x/y.png', 'https://x/z.png'],
      addressText: 'Ташкент',
    });
  });

  it.each([
    {
      name: 'raw is undefined',
      input: undefined,
      expectedImages: [],
      expectedIssues: [
        LISTING_DISPLAY_ITEM_ISSUE_CODES.ID_MISSING,
        LISTING_DISPLAY_ITEM_ISSUE_CODES.TITLE_MISSING,
        LISTING_DISPLAY_ITEM_ISSUE_CODES.ADDRESS_MISSING,
      ],
    },
    {
      name: 'raw is null',
      input: null,
      expectedImages: [],
      expectedIssues: [
        LISTING_DISPLAY_ITEM_ISSUE_CODES.ID_MISSING,
        LISTING_DISPLAY_ITEM_ISSUE_CODES.TITLE_MISSING,
        LISTING_DISPLAY_ITEM_ISSUE_CODES.ADDRESS_MISSING,
      ],
    },
    {
      name: 'images is not an array',
      input: { id: '', titleText: '', images: 'https://x/y.png', addressText: '' },
      expectedImages: [],
      expectedIssues: [
        LISTING_DISPLAY_ITEM_ISSUE_CODES.ID_MISSING,
        LISTING_DISPLAY_ITEM_ISSUE_CODES.TITLE_MISSING,
        LISTING_DISPLAY_ITEM_ISSUE_CODES.ADDRESS_MISSING,
      ],
    },
    {
      name: 'non-string fields and mixed images',
      input: {
        id: 123,
        titleText: false,
        images: [null, '', '  ', 'https://x/y.png', 42],
        addressText: {},
      },
      expectedImages: ['https://x/y.png'],
      expectedIssues: [
        LISTING_DISPLAY_ITEM_ISSUE_CODES.ID_MISSING,
        LISTING_DISPLAY_ITEM_ISSUE_CODES.TITLE_MISSING,
        LISTING_DISPLAY_ITEM_ISSUE_CODES.ADDRESS_MISSING,
      ],
    },
    {
      name: 'normalizeText collapses multiple spaces',
      input: {
        id: '  user-1   ',
        titleText: '  Mega    Promo   Title ',
        images: [],
        addressText: '  Tashkent    Yunusabad  ',
      },
      expectedImages: [],
      expectedIssues: [],
      expectedValue: {
        id: 'user-1',
        titleText: 'Mega Promo Title',
        addressText: 'Tashkent Yunusabad',
      },
    },
  ])('$name', ({ input, expectedImages, expectedIssues, expectedValue }) => {
    const output = validateListingDisplayItem(input as never);

    expect(output.ok).toBe(expectedIssues.length === 0);
    expect(output.issues).toEqual(expectedIssues);
    expect(output.value.images).toEqual(expectedImages);
    expect(output.value.id).toBe(expectedValue?.id ?? LISTING_DISPLAY_ITEM_DEFAULT_VALUE.ID);
    expect(output.value.titleText).toBe(
      expectedValue?.titleText ?? LISTING_DISPLAY_ITEM_DEFAULT_VALUE.TITLE
    );
    expect(output.value.addressText).toBe(
      expectedValue?.addressText ?? LISTING_DISPLAY_ITEM_DEFAULT_VALUE.ADDRESS
    );
  });
});
