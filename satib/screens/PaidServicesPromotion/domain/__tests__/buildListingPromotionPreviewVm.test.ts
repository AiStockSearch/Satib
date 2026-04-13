import { buildListingPromotionPreviewVm } from '../buildListingPromotionPreviewVm';
import type { ListingPromotionPreviewVm } from '../paidServicesPromotionPreview.types';

type Flags = { urgent: boolean; priceHighlight: boolean; colorHighlight: boolean };

describe('buildListingPromotionPreviewVm', () => {
  it.each<[string, Flags, ListingPromotionPreviewVm]>([
    [
      '000',
      { urgent: false, priceHighlight: false, colorHighlight: false },
      { showUrgentBadge: false, pricePresentation: 'plain', cardFrame: 'default' },
    ],
    [
      '001',
      { urgent: false, priceHighlight: false, colorHighlight: true },
      { showUrgentBadge: false, pricePresentation: 'plain', cardFrame: 'emphasized' },
    ],
    [
      '010',
      { urgent: false, priceHighlight: true, colorHighlight: false },
      { showUrgentBadge: false, pricePresentation: 'pill', cardFrame: 'default' },
    ],
    [
      '011',
      { urgent: false, priceHighlight: true, colorHighlight: true },
      { showUrgentBadge: false, pricePresentation: 'pill', cardFrame: 'emphasized' },
    ],
    [
      '100',
      { urgent: true, priceHighlight: false, colorHighlight: false },
      { showUrgentBadge: true, pricePresentation: 'plain', cardFrame: 'default' },
    ],
    [
      '101',
      { urgent: true, priceHighlight: false, colorHighlight: true },
      { showUrgentBadge: true, pricePresentation: 'plain', cardFrame: 'emphasized' },
    ],
    [
      '110',
      { urgent: true, priceHighlight: true, colorHighlight: false },
      { showUrgentBadge: true, pricePresentation: 'pill', cardFrame: 'default' },
    ],
    [
      '111',
      { urgent: true, priceHighlight: true, colorHighlight: true },
      { showUrgentBadge: true, pricePresentation: 'pill', cardFrame: 'emphasized' },
    ],
  ])('maps flags %s', (_id, services, expected) => {
    expect(buildListingPromotionPreviewVm({ services })).toEqual(expected);
  });
});
