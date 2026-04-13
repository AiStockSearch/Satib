import { deriveHomeOfferCardGridPromotionVm } from '../homeOfferCardGridPresentation';

describe('deriveHomeOfferCardGridPromotionVm', () => {
  const colors = {
    promotionIconHighlight: 'H',
    homeOfferGridImageBorder: 'B',
    promotionWashPrice: 'P',
    promotionWashUrgent: 'U',
    promotionWashTop: 'T',
    homeOfferGridSurface: 'S',
    promotionIconUrgent: 'uText',
    promotionIconTop: 'tText',
    listingDetailsTextPrimary: 'text',
  } as any;

  it('does not invent badge text when missing', () => {
    const urgent = deriveHomeOfferCardGridPromotionVm({ badge: undefined, promotionCodes: ['URGENT'] }, colors);
    expect(urgent.showBadge).toBe(false);
    expect(urgent.badgeText).toBe('');

    const top = deriveHomeOfferCardGridPromotionVm({ badge: undefined, promotionCodes: ['TOP'] }, colors);
    expect(top.showBadge).toBe(false);
    expect(top.badgeText).toBe('');
  });

  it('prefers explicit badge over fallbacks', () => {
    const vm = deriveHomeOfferCardGridPromotionVm({ badge: 'Акция', promotionCodes: ['URGENT', 'TOP'] }, colors);
    expect(vm.badgeText).toBe('Акция');
  });

  it('dedupes and trims promotionCodes', () => {
    const vm = deriveHomeOfferCardGridPromotionVm(
      { badge: undefined, promotionCodes: [' URGENT ', 'URGENT', '', 'PRICE_HIGHLIGHT'] },
      colors,
    );
    expect(vm.promotionCodes).toEqual(['URGENT', 'PRICE_HIGHLIGHT']);
  });

  it('uses highlight border color when AD_HIGHLIGHT active', () => {
    const vm = deriveHomeOfferCardGridPromotionVm({ badge: undefined, promotionCodes: ['AD_HIGHLIGHT'] }, colors);
    expect(vm.frameBorderColor).toBe('H');
  });

  it('treats PINNED like TOP for top styling', () => {
    const vm = deriveHomeOfferCardGridPromotionVm({ badge: 'Топ', promotionCodes: ['pinned'] }, colors);
    expect(vm.isTop).toBe(true);
    expect(vm.badgeBgColor).toBe('T');
  });
});

